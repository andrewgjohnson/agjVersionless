/**
 * The agjVersionless jQuery plugin.
 *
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
 * @file The source code for the agjVersionless jQuery plugin.
 * @copyright 2026 Andrew G. Johnson <andrew@andrewgjohnson.com>
 * @license MIT
 * @see {@link https://github.com/andrewgjohnson/agjVersionless GitHub Repository}
 * @see {@link https://agjVersionless.agjjQuery.org/ Online Documentation}
 * @author Andrew G. Johnson <andrew@andrewgjohnson.com>
 * @version 1.1.0
 */
interface JQueryStatic {
    agjVersionless: {
        bind<TElement extends Node | Window = HTMLElement>(element: JQuery<TElement>, event: string, fn: JQuery.EventHandler<TElement>): JQuery;
        bind<TElement extends Node | Window, TData>(element: JQuery<TElement>, event: string, data: TData, fn: JQuery.EventHandler<TElement, TData>): JQuery;
        unbind(element: JQuery<Node | Window>, event: string): JQuery;
        on<TElement extends Node | Window = HTMLElement>(element: JQuery<TElement>, event: string, fn: JQuery.EventHandler<TElement>): JQuery;
        on<TElement extends Node | Window, TData>(element: JQuery<TElement>, event: string, data: TData, fn: JQuery.EventHandler<TElement, TData>): JQuery;
        off(element: JQuery<Node | Window>, event: string): JQuery;
    };
}
interface JQuery<TElement = HTMLElement> {
    agjVersionless: {
        bind(event: string, fn: JQuery.EventHandler<TElement>): JQuery;
        bind<TData>(event: string, data: TData, fn: JQuery.EventHandler<TElement, TData>): JQuery;
        unbind(event: string): JQuery;
        on(event: string, fn: JQuery.EventHandler<TElement>): JQuery;
        on<TData>(event: string, data: TData, fn: JQuery.EventHandler<TElement, TData>): JQuery;
        off(event: string): JQuery;
    };
}
