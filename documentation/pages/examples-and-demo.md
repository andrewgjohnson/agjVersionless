---
layout:    default
title:     Examples/Demo • agjVersionless
permalink: /examples-and-demo/
nav_order: 3
nav_text:  Examples/Demo
---

# Examples/Demo

**agjVersionless** is designed to be easily integrated into existing projects quickly and without compatibility issues or any other conflicts. Because it's a jQuery plugin you will first need to include an HTML reference to the [jQuery JavaScript library](https://jquery.com) if you don't already have one. From there, simply add an HTML reference to [jquery.agjVersionless.js](/source/) to start using the agjVersionless plugin.

    <!-- Reference to the jQuery JavaScript library -->
    <script type="text/javascript" src="//code.jquery.com/jquery-4.0.0.min.js"></script>

    <!-- Reference to the agjVersionless jQuery plugin -->
    <script type="text/javascript" src="//agjVersionless.agjjQuery.org/distribution/jquery.agjVersionless.min.js"></script>

All of the examples below have interactive demos for you to try out.

## Example One: Counter

To bind an event handler (e.g. when an element is clicked) simply select a jQuery element and call its `agjVersionless.bind()` function. Alternatively you can call the `$.agjVersionless.bind()` function directly and pass your element as the first parameter. This code will work across jQuery 1, 2, 3 and 4 with no need for reverse compatibility considerations.

<form method="post" action="/examples-and-demo/#example-one-counter" onsubmit="return false;" class="interactive">
  {% include examples/01-counter-1.html %}
  <pre><code class="language-javascript">{% include examples/01-counter-1.js %}</code></pre>
</form>

[HTML Source](https://github.com/andrewgjohnson/agjVersionless/blob/main/examples/01-counter-1.html) & [JavaScript Source](https://github.com/andrewgjohnson/agjVersionless/blob/main/examples/01-counter-1.js)

<script type="text/javascript">
{% include examples/01-counter-1.js %}
</script>

<form method="post" action="/examples-and-demo/#example-one-counter" onsubmit="return false;" class="interactive">
  {% include examples/01-counter-2.html %}
  <pre><code class="language-javascript">{% include examples/01-counter-2.js %}</code></pre>
</form>

[HTML Source](https://github.com/andrewgjohnson/agjVersionless/blob/main/examples/01-counter-2.html) & [JavaScript Source](https://github.com/andrewgjohnson/agjVersionless/blob/main/examples/01-counter-2.js)

<script type="text/javascript">
{% include examples/01-counter-2.js %}
</script>

## Example Two: All the Functions

This example demonstrates all four available functions. `$.agjVersionless.bind()` and its alias `$.agjVersionless.on()` attach an event handler to an element; `$.agjVersionless.unbind()` and its alias `$.agjVersionless.off()` remove it. All four work identically across jQuery 1, 2, 3 and 4.

<form method="post" action="/examples-and-demo/#example-two-all-the-functions" onsubmit="return false;" class="interactive">
  {% include examples/02-all-the-functions-1.html %}
  <pre><code class="language-javascript">{% include examples/02-all-the-functions-1.js %}</code></pre>
</form>

[HTML Source](https://github.com/andrewgjohnson/agjVersionless/blob/main/examples/02-all-the-functions-1.html) & [JavaScript Source](https://github.com/andrewgjohnson/agjVersionless/blob/main/examples/02-all-the-functions-1.js)

<script type="text/javascript">
{% include examples/02-all-the-functions-1.js %}
</script>

<script type="text/javascript">
  (function($) {
    $('form.interactive > p').find('input[type=text], select, img').each(function() {
      // Add a tooltip with the element's id to all elements
      $(this).attr('title', this.id);
    });
  })(jQuery);
</script>
