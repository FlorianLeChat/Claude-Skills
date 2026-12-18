# PHP and Symfony

Typical stack: Symfony 7.4, PHP 8.2+ to 8.4+, Doctrine, Twig or a REST API, PostgreSQL / SQLite for tests, FrankenPHP, Docker in production. Code hosted on a private GitLab instance, GitHub as a mirror.

## Local environment

- Windows PHP 8.5 **with no coverage driver** (no Xdebug, no PCOV) and **no Docker**. GitLab CI (`.gitlab/.gitlab-ci.yml`) is the reference for coverage.
- **Never run `composer update` or `composer require` without `--no-plugins`**: Symfony Flex would apply its recipes and rewrite `compose.yaml`, `.env.*`, `config/bundles.php`, `phpunit.xml`, the auto-scripts... To refresh only the lock hash: `composer update --lock --no-plugins`.
- The test environment loads `.env` (and `phpunit.xml`), never `.env.local`.

## Checks

Depending on the tool the repository uses:

```bash
vendor/bin/phpcs -s                          # or: vendor/bin/php-cs-fixer check --diff
vendor/bin/phpstan analyse --memory-limit=-1
vendor/bin/phpmd src ansi phpmd.xml          # or: vendor/bin/phpmd analyze --format=ansi src
vendor/bin/phpunit
composer audit                               # for a security audit
```

PhpStorm also runs EA Extended and SonarLint: code must be free of their warnings (unused imports, redundant `static` in a `final` class, polymorphic calls on an interface, non-complementary `??` operands).

## Style

- PSR-12, checked by PHPCS or PHP CS Fixer depending on the project; `declare(strict_types=1);` where the project requires it. Braces and indentation: follow the repository's tool and `.editorconfig`.
- Type casts (`(int)`) rather than `intval()`.
- `use` statements sorted as a staircase (see SKILL.md), like the extensions and dependencies of `composer.json`.
- In a `final` class, `self::` rather than `static::`.
- Translation keys are organised in blank line separated groups (one per area), with the same keys in the same order in every locale; a new key joins its group, never the end of the file.

## Architecture

- Services, value resolvers and adapters **keep no per-request state** (FrankenPHP workers reuse them across requests).
- When the project follows Action-Domain-Responder: one invokable action per endpoint holding no business rule; a domain that knows nothing of HTTP, throws exceptions carrying a translation key and reaches the outside through `Port/` interfaces; the infrastructure implements the ports.
- Every API change updates the OpenAPI specification (endpoint, field, constraint, status, message, header, examples) in the same commit, then passes its lint.

## PHPUnit tests

- **Never touch the network**: doubles (`tests/Mock/`) replace the HTTP client, mailer, storage and protocols, wired by `config/` for the `test` environment. Their static state is reset in `setUp()`.
- Assertions as `self::assertX()`; mock builders stay on `$this` (`$this->once()`, `$this->createMock()`).
- **Target 100% line coverage of `src/`**: every change to `src/` ships with the tests that keep it there, in the same commit or the tests commit of the same batch. `@codeCoverageIgnore` only for a line unreachable without real infrastructure, with a comment giving the reason.
- Add tests sparingly: extend the method that already reaches the same state; delete a test that only proves the framework works.
- After reloading the fixtures, log the user in again (the IDs change).

## Logging and sensitive data

- Never log a key, a password, a secret, a hash, a full email address, a full IP address (anonymize it), or the path and query of an outbound URL (log its host).
- Levels: `debug` for detail, `info` for a normal event, `warning` for a refused input or an unreachable third party, `error` for an application failure, `critical` for what must wake the administrator. No per-method trace lines.
