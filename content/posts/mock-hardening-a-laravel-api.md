---
mock: true
title: Hardening a Laravel API before launch
date: 2026-11-28
summary: "The checks I run on every API before it meets real traffic: auth boundaries, rate limits, mass assignment and the logs you will want later."
tags: [laravel, security]
---

> Mock post. It exists only to preview the blog layout. Delete this file before you publish.

This paragraph is placeholder text. It shows the measure, the line height and the rhythm of a real post. Replace it with the first paragraph of the article.

## A section heading

Placeholder text for a second paragraph, with a [link](https://example.com) and some `inline code` to check the styles.

```php
// placeholder code block
Route::middleware(['auth:sanctum', 'throttle:api'])->group(function () {
    Route::apiResource('projects', ProjectController::class);
});
```

- A first list item
- A second list item
- A third list item
