---
layout: page
title: projects
permalink: /projects/
nav: true
nav_order: 3
---

{% assign sorted_projects = site.projects | sort: "importance" %}

<div class="projects selected-projects project-list">
  {% for project in sorted_projects %}
    {% include project_row.liquid %}
  {% endfor %}
</div>
