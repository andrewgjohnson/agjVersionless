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
 * @file The ESLint configuration file for the agjVersionless jQuery plugin.
 * @copyright 2026 Andrew G. Johnson <andrew@andrewgjohnson.com>
 * @license MIT
 * @see {@link https://github.com/andrewgjohnson/agjVersionless GitHub Repository}
 * @see {@link https://agjVersionless.agjjQuery.org/ Online Documentation}
 * @author Andrew G. Johnson <andrew@andrewgjohnson.com>
 * @version 1.1.0
 */

import createConfig from '@agjjquery/coding-style/eslint';
import globals from 'globals';

export default createConfig(
  [
    'examples/*.js',
    'gulpfile.js',
    'nyc.config.js',
    'source/jquery.agjVersionless.ts',
    'tests/*.js',
  ],
  [
    {
      files: ['gulpfile.js', 'nyc.config.js', 'tests/*.js'],
      languageOptions: {
        sourceType: 'commonjs',
        globals: globals.node,
      },
    },
    {
      files: ['examples/*.js'],
      rules: {
        'jsdoc/require-file-overview': 'off',
        // Arrow functions are ES6 and unsupported in older browsers; the example
        // snippets must use classic `function () {}` callbacks. Turn off the rule
        // that pushes callbacks toward arrows, then forbid arrows outright below.
        'prefer-arrow-callback': 'off',
        // The example snippets are shown verbatim on the documentation site and
        // must use `var` (not let/const) for broad, old-browser-friendly
        // copy/paste — so `no-var` is disabled and let/const are forbidden
        'no-var': 'off',
        'no-restricted-syntax': [
          'error',
          {
            selector: "VariableDeclaration[kind='let']",
            message: 'Use var instead of let in example snippets.',
          },
          {
            selector: "VariableDeclaration[kind='const']",
            message: 'Use var instead of const in example snippets.',
          },
          {
            selector: 'ArrowFunctionExpression',
            message:
              'Use a classic function expression instead of an arrow function in example snippets.',
          },
        ],
      },
    },
  ],
);
