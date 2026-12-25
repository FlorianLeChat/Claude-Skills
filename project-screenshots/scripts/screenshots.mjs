import { fileURLToPath } from "node:url";
import { PROJECTS } from "./projects.mjs";
import { join, resolve } from "node:path";
import { createRequire } from "node:module";
import { mkdir, rm, stat } from "node:fs/promises";

const ROOT = fileURLToPath( new URL( "../../..", import.meta.url ) );
const THUMBNAILS = "Portfolio/src/lib/images";

const SETTLE_DELAY = 2500;
const STABLE_ATTEMPTS = 10;
const REQUEST_ATTEMPTS = 5;
const TOO_MANY_REQUESTS = 429;

/**
 * Loads a package installed in a sibling repository, this one having no dependency of its own.
 *
 * @param repository - The folder name of the repository.
 * @param name - The package name.
 * @returns The package exports.
 * @author Claude
 */
const borrow = ( repository, name ) => createRequire( join( ROOT, repository, "package.json" ) )( name );

const sharp = borrow( "Simple-File-Storage", "sharp" );

/**
 * Sends the requests to the user's server one at a time, retrying the ones it rate limits.
 *
 * A single page can load enough files to reach the limit, and it then renders without its styles or scripts.
 *
 * @param page - The Playwright page to throttle.
 * @author Claude
 */
const throttle = async ( page ) =>
{
    let queue = Promise.resolve();

    const send = async ( route ) =>
    {
        for ( let attempt = 1; attempt <= REQUEST_ATTEMPTS; attempt++ )
        {
            const response = await route.fetch();
            const isLimited = response.status() === TOO_MANY_REQUESTS;

            if ( !isLimited || attempt === REQUEST_ATTEMPTS ) return route.fulfill( { response } );

            await new Promise( ( done ) => setTimeout( done, 1000 * attempt ) );
        }
    };

    await page.route( /^https:\/\/[^/]*florian-dev\.fr\//, ( route ) =>
    {
        queue = queue.then( () => send( route ) ).catch( () => route.abort().catch( () => {} ) );
    } );
};

/**
 * Takes screenshots until two in a row are identical, so that no animation is caught halfway.
 *
 * A page that never stops moving (a blinking cursor, an animated background) yields its last screenshot.
 *
 * @param page - The Playwright page to capture.
 * @returns The PNG data.
 * @author Claude
 */
const takeStable = async ( page ) =>
{
    let previous = await page.screenshot();

    for ( let attempt = 1; attempt < STABLE_ATTEMPTS; attempt++ )
    {
        const current = await page.screenshot();
        if ( current.equals( previous ) ) return current;

        previous = current;
    }

    return previous;
};

/**
 * Captures one project into the folder, at the size it is published in.
 *
 * @param browser - The running Playwright browser.
 * @param folder - The folder receiving the capture.
 * @param name - The project name in the registry.
 * @throws When the page misses a file of its own site, shows a known bug, or cannot be prepared.
 * @author Claude
 */
const capture = async ( browser, folder, name ) =>
{
    const { url, size, broken, prepare, viewport = size, locale = "en-GB" } = PROJECTS[ name ];
    const context = await browser.newContext( { locale, viewport, colorScheme: "dark" } );

    try
    {
        const page = await context.newPage();
        const { origin } = new URL( url );
        const missing = new Set();

        page.on( "response", ( response ) =>
        {
            const isOwnFile = response.url().startsWith( origin );
            if ( isOwnFile && response.status() >= 400 ) missing.add( `${ response.status() } ${ response.url() }` );
        } );

        await throttle( page );
        await page.goto( url, { timeout: 60000 } );
        await page.waitForTimeout( SETTLE_DELAY );
        await prepare?.( page );
        await page.evaluate( () => document.fonts.ready );

        if ( missing.size > 0 ) throw new Error( `missing files: ${ [ ...missing ].join( ", " ) }` );

        const text = await page.locator( "body" ).innerText();
        if ( broken?.test( text ) ) throw new Error( `production bug: the page shows ${ broken }` );

        await sharp( await takeStable( page ) )
            .resize( size.width, size.height, { fit: "fill" } )
            .removeAlpha()
            .png()
            .toFile( join( folder, `${ name }.png` ) );
    }
    finally
    {
        await context.close();
    }
};

/**
 * Writes the README image and the Portfolio thumbnail of one captured project.
 *
 * @param folder - The folder holding the captures.
 * @param name - The project name in the registry.
 * @throws When the project has no capture in the folder.
 * @author Claude
 */
const publish = async ( folder, name ) =>
{
    const source = join( folder, `${ name }.png` );
    const { readme, thumbnail } = PROJECTS[ name ];

    await stat( source );

    if ( readme )
    {
        await sharp( source ).png( { compressionLevel: 9, adaptiveFiltering: true } ).toFile( join( ROOT, readme ) );
    }

    if ( thumbnail )
    {
        await sharp( source ).webp( { quality: 80, effort: 6 } ).toFile( join( ROOT, THUMBNAILS, `${ name }.webp` ) );
    }
};

const [ command, target, ...requested ] = process.argv.slice( 2 );
const names = requested.length > 0 ? requested : Object.keys( PROJECTS );
const unknown = names.filter( ( name ) => !Object.hasOwn( PROJECTS, name ) );
const isValid = [ "capture", "publish" ].includes( command ) && target && unknown.length === 0;

if ( !isValid )
{
    console.error( "Usage: node screenshots.mjs <capture|publish> <folder> [names...]" );
    console.error( `Projects: ${ Object.keys( PROJECTS ).join( ", " ) }` );
    process.exit( 1 );
}

const folder = resolve( target );
await mkdir( folder, { recursive: true } );

const browser = command === "capture" ? await borrow( "Portfolio", "@playwright/test" ).chromium.launch() : undefined;

for ( const name of names )
{
    try
    {
        if ( browser )
        {
            await rm( join( folder, `${ name }.png` ), { force: true } );
            await capture( browser, folder, name );
        }
        else
        {
            await publish( folder, name );
        }

        console.log( `${ name }: done` );
    }
    catch ( error )
    {
        process.exitCode = 1;
        console.error( `${ name }: ${ error.message.split( "\n" )[ 0 ] }` );
    }
}

await browser?.close();
