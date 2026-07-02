---
layout:    default
title:     Menu • agjVersionless
permalink: /menu/
---

# Menu

<ul>
    {% assign pages_sorted = site.pages | where_exp: "item", "item.nav_order" | sort: 'nav_order' %}
    {% for page in pages_sorted %}
        <li>
            <a href="{{ page.url | prepend: site.baseurl }}" title="{{ page.nav_text }}">
                {{ page.nav_text }}
            </a>
        </li>
    {% endfor %}
</ul>
