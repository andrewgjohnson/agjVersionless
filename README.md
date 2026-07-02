# agjVersionless

[![MIT License](https://img.shields.io/badge/license-MIT-0366d6.png?colorB=0366d6&style=flat-square)](https://github.com/andrewgjohnson/agjVersionless/blob/main/LICENSE)
[![Current Release](https://img.shields.io/github/release/andrewgjohnson/agjVersionless.png?colorB=0366d6&style=flat-square&logoColor=white&logo=github)](https://github.com/andrewgjohnson/agjVersionless/releases)
[![Tested by QUnit](https://img.shields.io/badge/qunit-passing-0366d6.png?colorB=0366d6&style=flat-square)](https://agjVersionless.agjjQuery.org/tests/index.html)
[![Coveralls Coverage](https://img.shields.io/coverallsCoverage/github/andrewgjohnson/agjVersionless.png?colorB=0366d6&style=flat-square&logoColor=white&logo=coveralls)](https://coveralls.io/github/andrewgjohnson/agjVersionless)
[![Issues](https://img.shields.io/github/issues/andrewgjohnson/agjVersionless.png?colorB=0366d6&style=flat-square&logoColor=white&logo=github)](https://github.com/andrewgjohnson/agjVersionless/issues)
[![npm Downloads](https://img.shields.io/npm/dt/@agjjquery/agjversionless.png?colorB=0366d6&style=flat-square&logoColor=white&logo=npm)](https://www.npmjs.com/package/@agjjquery/agjversionless)
[![Patreon](documentation/images/patreon-badge.png)](https://patreon.com/agjopensource)

<p align="center">
  <a href="https://agjversionless.agjjquery.org/" title="">
    <img src="documentation/images/avatar.png" alt="" title="" width="400" id="avatar" />
  </a>
</p>

## Description

**agjVersionless** is a plugin for the [jQuery](https://jquery.com/) JavaScript library to handle functionality regardless of jQuery version. Works with jQuery 1, 2, 3 and 4.

## Usage

Include the plugin after jQuery:

```html
<script src="https://code.jquery.com/jquery-4.0.0.min.js"></script>
<script src="https://agjVersionless.agjjQuery.org/distribution/jquery.agjVersionless.min.js"></script>
```

Then use the `$.agjVersionless` API:

```javascript
// Bind an event handler regardless of jQuery version
$('#my-element').agjVersionless.bind('click', function() {
  console.log('clicked');
});

// Unbind an event handler regardless of jQuery version
$('#my-element').agjVersionless.unbind('click');
```

If you need to support IE6, IE7 or IE8, use the `$.agjVersionless` form instead as `element.agjVersionless` relies on `Object.defineProperty` which those browsers do not support on plain objects:

```javascript
// Bind an event handler regardless of jQuery version (IE6+ compatible)
$.agjVersionless.bind($('#my-element'), 'click', function() {
  console.log('clicked');
});

// Unbind an event handler regardless of jQuery version (IE6+ compatible)
$.agjVersionless.unbind($('#my-element'), 'click');
```

## API

### `element.agjVersionless.bind(event, [data], fn)` or `$.agjVersionless.bind(element, event, [data], fn)`

Binds an event handler to an element regardless of jQuery version. Works with jQuery 1, 2, 3 and 4. Note that the `element.agjVersionless` form requires IE9 or later; use `$.agjVersionless` if you need to support IE6, IE7 or IE8.

### `element.agjVersionless.unbind(event)` or `$.agjVersionless.unbind(element, event)`

Unbinds an event handler from an element regardless of jQuery version. Works with jQuery 1, 2, 3 and 4. Note that the `element.agjVersionless` form requires IE9 or later; use `$.agjVersionless` if you need to support IE6, IE7 or IE8.

## Contributing

Please read the [contributing guidelines](https://github.com/andrewgjohnson/agjVersionless/blob/main/.github/CONTRIBUTING.md) before submitting a pull request.

## License

Copyright (c) 2026 Andrew G. Johnson <andrew@andrewgjohnson.com>

Licensed under the [MIT License](https://github.com/andrewgjohnson/agjVersionless/blob/main/LICENSE).
