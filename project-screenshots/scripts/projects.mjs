const PAGES = "https://pages.florian-dev.fr/floriantrayon";

const DESKTOP = { width: 1024, height: 850 };
const DESKTOP_LARGE = { width: 1205, height: 1000 };
const MOBILE = { width: 407, height: 813 };

/**
 * Every capture, by name. The name is also the file name of the Portfolio thumbnail.
 *
 * - `url`: production address.
 * - `size`: size of the published image.
 * - `viewport`: size of the browser window when it differs from `size`, with the same ratio.
 * - `locale`: browser language, English by default.
 * - `readme`: PNG shown by the README, relative to the folder holding the repositories.
 * - `thumbnail`: whether the Portfolio shows the capture as a project thumbnail.
 * - `broken`: text that betrays a production bug and makes the capture fail.
 * - `prepare`: steps that put the page in a presentable state.
 *
 * @author Claude
 */
export const PROJECTS = {
    portfolio: {
        url: "https://www.florian-dev.fr/",
        size: DESKTOP,
        thumbnail: true
    },
    portfolio_english: {
        url: "https://www.florian-dev.fr/",
        size: MOBILE,
        readme: "Portfolio/.gitlab/images/portfolio_english.png"
    },
    portfolio_french: {
        url: "https://www.florian-dev.fr/",
        size: MOBILE,
        locale: "fr-FR",
        readme: "Portfolio/.gitlab/images/portfolio_french.png"
    },
    filestorage: {
        url: "https://files.florian-dev.fr/",
        size: DESKTOP,
        readme: "Simple-File-Storage/.gitlab/images/simple-file-storage.png",
        thumbnail: true,
        prepare: ( page ) => page.waitForTimeout( 4000 )
    },
    sourceconsole: {
        url: "https://console.florian-dev.fr/",
        size: DESKTOP,
        readme: "Source-Web-Console/.gitlab/images/source-web-console.png",
        thumbnail: true
    },
    mangaparadise: {
        url: "https://manga-paradise.fr/",
        size: DESKTOP,
        broken: /\[popup_anything/,
        thumbnail: true
    },
    terminalhomepage: {
        url: `${ PAGES }/Terminal-Homepage/`,
        size: DESKTOP,
        viewport: DESKTOP_LARGE,
        readme: "Terminal-Homepage/.gitlab/images/terminal-homepage.png",
        thumbnail: true,
        prepare: async ( page ) =>
        {
            await page.locator( "input" ).last().fill( "menu" );
            await page.keyboard.press( "Enter" );
        }
    },
    ravenshortener: {
        url: "https://url.florian-dev.fr/",
        size: DESKTOP,
        readme: "Raven-Url-Shortener/.gitlab/images/raven-url-shortener.png",
        thumbnail: true
    },
    onlineresume: {
        url: `${ PAGES }/Online-Resume/`,
        size: DESKTOP,
        readme: "Online-Resume/.gitlab/images/online-resume.png",
        thumbnail: true,
        prepare: async ( page ) =>
        {
            const replaceText = ( element, text ) =>
            {
                element.textContent = text;
            };

            await page.locator( "header a[href^='mailto:']" ).evaluate( replaceText, "john@doe.com" );
            await page.locator( "header a[href^='tel:']" ).evaluate( replaceText, "123-456-7890" );
        }
    },
    timeloop: {
        url: `${ PAGES }/TimeLoop/`,
        size: DESKTOP,
        viewport: DESKTOP_LARGE,
        readme: "TimeLoop/.gitlab/images/timeloop.png",
        thumbnail: true,
        prepare: async ( page ) =>
        {
            await page.getByText( "Now", { exact: true } ).first().click();
            await page.locator( "select" ).nth( 1 ).selectOption( "2038-01-19T03:14:07" );
            await page.waitForTimeout( 2000 );
        }
    },
    blog: {
        url: "https://blog.florian-dev.fr/",
        size: DESKTOP,
        readme: "Blog/.gitlab/images/blog.png",
        thumbnail: true
    },
    magicanswers: {
        url: `${ PAGES }/Magic-Answers/`,
        size: DESKTOP,
        readme: "Magic-Answers/.gitlab/images/magic-answers.png",
        thumbnail: true,
        prepare: async ( page ) =>
        {
            await page.locator( "input:visible" ).first().fill( "Will raccoons rule the world?" );
            await page.getByRole( "button", { name: "Cast the magic" } ).click();
            await page.waitForTimeout( 6000 );
        }
    },
    terminalstories: {
        url: `${ PAGES }/Terminal-Stories/`,
        size: DESKTOP,
        readme: "Terminal-Stories/.gitlab/images/terminal-stories.png",
        thumbnail: true,
        prepare: async ( page ) =>
        {
            await page.getByText( "Press ENTER to begin" ).waitFor();
            await page.keyboard.press( "Enter" );
            await page.waitForTimeout( 3000 );
        }
    },
    pericles: {
        url: "https://wiki.florian-dev.fr/data/",
        size: DESKTOP,
        readme: "Pericles-Initiative/.gitlab/images/pericles-initiative.png",
        thumbnail: true,
        prepare: async ( page ) =>
        {
            await page.getByRole( "button", { name: "Load the demonstration content" } ).click();
            await page.getByRole( "button", { name: "Load", exact: true } ).click();
            await page.waitForTimeout( 2000 );
            await page.locator( "header a[href='/']" ).first().click();
            await page.mouse.move( 0, 0 );
            await page.waitForTimeout( 3000 );
        }
    }
};
