---
layout: home
title: Home
nav_order: 1
permalink: /
---

{% assign blog_posts = "" | split: "" %}
{% for p in site.pages %}
  {% assign path_segments = p.path | split: '/' %}
  {% if path_segments.size > 3 and path_segments[0] == 'blog' and path_segments[1] == 'categories' %}
    {% if p.date and p.name != 'index.md' %}
      {% unless p.title == 'Announcements' or p.title == 'Releases' or p.title == 'Preview' %}
        {% assign blog_posts = blog_posts | push: p %}
      {% endunless %}
    {% endif %}
  {% endif %}
{% endfor %}
{% assign sorted_posts = blog_posts | sort: 'date' | reverse %}
{% assign latest_post = sorted_posts | first %}

<div class="apple-hero-light" markdown="1">

<a class="hero-chip" href="{{ latest_post.url | relative_url }}"><span class="hero-chip-label">Latest</span><span class="hero-chip-title">{{ latest_post.title }}</span></a>

# LabIMotion Blog

Standardize your lab data with flexibility — updates, releases, and feature deep dives written for researchers.

[Try LabIMotion](https://labimotion-stage.ibcs.kit.edu/home){: .btn .btn-primary }
[View on GitHub](https://github.com/LabIMotion/labimotion){: .btn }
[View Template Hub](https://www.chemotion-repository.net/home/genericHub){: .btn }

</div>

<div class="section-head">
  <h2 id="latest-updates">Latest Updates</h2>
  <nav class="section-links" aria-label="More posts">
    <a href="{{ '/blog/archive' | relative_url }}">All posts</a>
    <a href="{{ '/blog/categories' | relative_url }}">Categories</a>
  </nav>
</div>

<div class="post-grid">
{% for post in sorted_posts limit:3 %}
  {% include post-preview.html post=post show_categories=true %}
{% endfor %}
</div>

{% include subscribe-feedback.html %}
