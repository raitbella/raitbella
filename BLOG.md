# Blog content

The Blog page reads `data/posts.json`. It builds the category filters and post cards from that file; choosing a category shows only matching posts.

## Add a post

Add an object to the `posts` array with a unique `slug`, `title`, `category`, and `summary`:

```json
{
  "slug": "my-new-post",
  "title": "My new post",
  "category": "wordpress",
  "summary": "A short description shown on the Blog page.",
  "url": "posts/my-new-post.html"
}
```

The `category` must match an `id` in the `categories` array. Add a category there to create its filter automatically. Cards only show a “Read article” link when their `url` is set. The WordPress performance article is the only published post at the moment; demo entries have been removed.

The page loads JSON with `fetch`, so preview it through a local web server (such as VS Code Live Server), not by opening `blog.html` as a `file://` URL. Upload the full project folder with `index.html` at the site root so the relative asset and data paths resolve.

## Article monetization

The WordPress performance article includes a reserved Carbon Ads slot and a Buy Me a Coffee support button. Add Carbon's official dashboard snippet to `#carbon-ad-slot` after the site is accepted as a publisher. The support button needs the creator's Buy Me a Coffee page URL before it can be activated.
