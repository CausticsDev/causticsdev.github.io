---
---
/* Built by GitHub Pages on every push: lists every image in DEMO/. Nothing to edit. */
window.DEMO_IMAGES = [
{%- assign files = site.static_files | sort: "name" -%}
{%- for f in files -%}
  {%- assign folder = f.path | slice: 0, 6 -%}
  {%- assign ext = f.extname | downcase -%}
  {%- if folder == "/DEMO/" -%}
    {%- case ext -%}
      {%- when ".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif" %}
  {{ f.path | remove_first: "/" | jsonify }},
    {%- endcase -%}
  {%- endif -%}
{%- endfor %}
];
