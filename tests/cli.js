/**
 * Copyright (c) 2026 Andrew G. Johnson <andrew@andrewgjohnson.com>
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 * @file The CLI runner for the agjVersionless plugin test suite.
 * @copyright 2026 Andrew G. Johnson <andrew@andrewgjohnson.com>
 * @license MIT
 * @see {@link https://github.com/andrewgjohnson/agjVersionless GitHub Repository}
 * @see {@link https://agjVersionless.agjjQuery.org/ Online Documentation}
 * @author Andrew G. Johnson <andrew@andrewgjohnson.com>
 * @version 1.1.0
 */

const {JSDOM} = require('jsdom');
const {window} = new JSDOM(
  '<!DOCTYPE html>' +
    '<html>' +
    '<head>' +
    '<meta charset="utf-8" />' +
    '<title>agjVersionless QUnit Test Suite</title>' +
    '</head>' +
    '<body>' +
    '<div id="qunit"></div>' +
    '<div id="qunit-fixture"></div>' +
    '</body>' +
    '</html>',
);
const {document, navigator} = window;

global.window = window;
global.document = document;
global.navigator = navigator;

// JQUERY_PACKAGE selects which installed jQuery version to load (see the
// aliased devDependencies in package.json); defaults to jQuery 4.
const jQuery = require(process.env.JQUERY_PACKAGE || 'jquery');
global.jQuery = jQuery;

// The agjVersionless plugin and QUnit test suite
require('../distribution/jquery.agjVersionless.js');
require('./qunit.js');
