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

[![Patreon - Become a Patron](https://raster.shields.io/badge/Patreon%20-become%20a%20Patron-FD334A.png?style=for-the-badge&logo=patreon&logoColor=FD334A)](https://patreon.com/agjopensource)

**agjVersionless** is an [agjjQuery.org](https://agjjquery.org) plugin.

## Examples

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

## JavaScript Functions

We use the dollar sign alias (`$`) instead of the `jQuery` global for documentation but either can be referenced.

### element.agjVersionless.bind(_event [, data], fn_) / $.agjVersionless.bind(_element, event [, data], fn_)

```javascript
// Bind an event handler regardless of jQuery version
$('#my-element').agjVersionless.bind('click', function() {
  console.log('clicked');
});

// Bind an event handler regardless of jQuery version (IE6+ compatible)
$.agjVersionless.bind($('#my-element'), 'click', function() {
  console.log('clicked');
});
```

Binds an event handler to an element regardless of jQuery version. Works with jQuery 1, 2, 3 and 4. Note that the `element.agjVersionless` form requires IE9 or later; use `$.agjVersionless` if you need to support IE6, IE7 or IE8.

### element.agjVersionless.unbind(_event_) / $.agjVersionless.unbind(_element, event_)

```javascript
// Unbind an event handler regardless of jQuery version
$('#my-element').agjVersionless.unbind('click');

// Unbind an event handler regardless of jQuery version (IE6+ compatible)
$.agjVersionless.unbind($('#my-element'), 'click');
```

Unbinds an event handler from an element regardless of jQuery version. Works with jQuery 1, 2, 3 and 4. Note that the `element.agjVersionless` form requires IE9 or later; use `$.agjVersionless` if you need to support IE6, IE7 or IE8.

## Usage/Installation

You will need an HTML reference to jQuery in order for the plugin to function.

    <!-- Reference to the jQuery JavaScript library -->
    <script type="text/javascript" src="//code.jquery.com/jquery-4.0.0.min.js"></script>

### With npm or Yarn

This plugin offers support for the [npm](https://www.npmjs.com/) and [Yarn](https://yarnpkg.com/) dependency managers. You can find the agjVersionless package online on [npmjs.com](https://www.npmjs.com/package/@agjjquery/agjversionless).

#### Install using npm

Run this command to install the plugin using npm:

    npm install @agjjquery/agjversionless

#### Install using Yarn

Run this command to install the plugin using Yarn:

    yarn add @agjjquery/agjversionless

Once installed you can start using agjVersionless within your project by adding an HTML reference to the plugin’s JavaScript file.

    <!-- Reference to the agjVersionless jQuery plugin -->
    <script type="text/javascript" src="./node_modules/@agjjquery/agjversionless/distribution/jquery.agjVersionless.min.js"></script>

### Without npm or Yarn

To use without npm or Yarn add an HTML reference to the [JavaScript source](https://agjversionless.agjjquery.org/source/javascript/) which you will need to download and host. Run this command to download it via the terminal:

    curl -o jquery.agjVersionless.min.js 'https://cdn.jsdelivr.net/npm/@agjjquery/agjversionless/distribution/jquery.agjVersionless.min.js'

Once downloaded, you must reference the file in your HTML:

    <!-- Reference to the agjVersionless jQuery plugin -->
    <script type="text/javascript" src="jquery.agjVersionless.min.js"></script>

## Unit Testing

The plugin uses jQuery’s [QUnit](https://qunitjs.com/) framework for unit testing. All units tests are located in the [qunit.js](https://github.com/andrewgjohnson/agjVersionless/blob/main/tests/qunit.js) file. The unit tests can be run online in-browser at [agjVersionless.agjjQuery.org/tests/index.html](https://agjVersionless.agjjQuery.org/tests/index.html). We aim for 100% code coverage.

## Help Requests

Please post any questions in the [discussions area](https://github.com/andrewgjohnson/agjVersionless/discussions) on GitHub if you need help.

If you discover a bug please [enter an issue](https://github.com/andrewgjohnson/agjVersionless/issues/new) on GitHub. When submitting an issue please use our [issue templates](https://github.com/andrewgjohnson/agjVersionless/tree/main/.github/ISSUE_TEMPLATE).

## Contributing

Please read our [contributing guidelines](https://github.com/andrewgjohnson/agjVersionless/blob/main/.github/CONTRIBUTING.md) if you want to contribute.

You can contribute financially by becoming a [patron](https://patreon.com/agjopensource) at [patreon.com/agjopensource](https://patreon.com/agjopensource) to support agjVersionless and [other agjjQuery.org plugins](https://agjjquery.org/plugins/).

[![Patreon - Become a Patron](https://raster.shields.io/badge/Patreon%20-become%20a%20Patron-FD334A.png?style=for-the-badge&logo=patreon&logoColor=FD334A)](https://patreon.com/agjopensource)

## Acknowledgements

This plugin was started by [Andrew G. Johnson (@andrewgjohnson)](https://github.com/andrewgjohnson).

Full list of contributors:
 * [Andrew G. Johnson (@andrewgjohnson)](https://github.com/andrewgjohnson)

Our [security policies and procedures](https://github.com/andrewgjohnson/agjVersionless/blob/main/.github/SECURITY.md) come via the [atomist/samples](https://github.com/atomist/samples/blob/master/SECURITY.md) project. Our [issue templates](https://github.com/andrewgjohnson/agjVersionless/tree/main/.github/ISSUE_TEMPLATE) come via the [tensorflow/tensorflow](https://github.com/tensorflow/tensorflow/blob/master/SECURITY.md) project. Our [pull request template](https://github.com/andrewgjohnson/agjVersionless/blob/main/.github/PULL_REQUEST_TEMPLATE.md) comes via the [stevemao/github-issue-templates](https://github.com/stevemao/github-issue-templates) project. The [Jekyll theme](https://github.com/andrewgjohnson/open-source-documentation-jekyll-theme) was released by [Andrew G. Johnson](https://github.com/andrewgjohnson).

## Changelog

You can find all notable changes in the [changelog](https://github.com/andrewgjohnson/agjVersionless/blob/main/CHANGELOG.md).
