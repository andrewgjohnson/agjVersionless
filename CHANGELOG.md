# Changelog

All notable changes to the [agjVersionless plugin](https://github.com/andrewgjohnson/agjVersionless) will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/) and this plugin adheres to [Semantic Versioning](https://semver.org/).

## [v1.1.0](https://github.com/andrewgjohnson/agjVersionless/releases/tag/v1.1.0) (July 7, 2026)
 * Bundled TypeScript type declarations (`distribution/jquery.agjVersionless.d.ts`) so consumers get fully typed `$.agjVersionless` and `element.agjVersionless` APIs
 * Declared `jquery` as a required peer dependency and `@types/jquery` as an optional peer dependency
 * Rewrote the public TypeScript type signatures as overloaded generics and removed every `any` cast, so an event handler’s `event.data` is now correctly typed
 * Expanded the automated test suite to run against jQuery 1, 2, 3 and 4 for genuine cross-version code coverage (previously only a single version was exercised)
 * Simplified the internal jQuery-version dispatch from a `switch` to an `if`/`else` with no change to runtime behaviour
 * Added npm and Yarn installation instructions plus unit testing, help, acknowledgements and changelog sections to the README
 * Enforced ES5-only example snippets (no `let`, `const` or arrow functions) via ESLint for maximum browser compatibility

## [v1.0.0](https://github.com/andrewgjohnson/agjVersionless/releases/tag/v1.0.0) (July 1, 2026)
 * Initial release
