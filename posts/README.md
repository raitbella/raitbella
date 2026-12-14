# Full article pages

Create one standalone HTML file per published article in this folder. Use the post's `slug` as the filename, such as `posts/wordpress-performance.html`.

Then add the matching path to that post's `url` field in `data/posts.json`:

```json
"url": "posts/wordpress-performance.html"
```

Cards without a `url` remain summaries and do not show a dead “Read article” link.
