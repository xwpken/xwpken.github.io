---
layout: page
permalink: /cv/
title: cv
nav: false
nav_order: 1
---

{% if site.data.socials.cv_pdf %}
  {% if site.data.socials.cv_pdf contains '://' %}
    {% assign cv_pdf_url = site.data.socials.cv_pdf %}
  {% else %}
    {% assign cv_pdf_url = site.data.socials.cv_pdf | relative_url %}
  {% endif %}

  <iframe class="cv-pdf-frame" src="{{ cv_pdf_url }}" title="Weipeng Xu CV"></iframe>
  <p class="cv-pdf-download"><a href="{{ cv_pdf_url }}" target="_blank" rel="noopener">Open or download the PDF</a></p>
{% else %}
  <p>The CV PDF has not been published yet.</p>
{% endif %}
