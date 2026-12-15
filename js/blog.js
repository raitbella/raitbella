(function () {
  var filtersNode = document.getElementById('blog-filters');
  var gridNode = document.getElementById('blog-grid');
  var statusNode = document.getElementById('blog-status');

  if (!filtersNode || !gridNode || !statusNode) return;

  var selectedCategory = 'all';
  var categories = [];
  var posts = [];
  var cardClasses = 'blog-card rounded-xl border border-zinc-200 bg-white/90 p-5';

  function makeElement(tagName, className, content) {
    var element = document.createElement(tagName);
    if (className) element.className = className;
    if (content !== undefined) element.textContent = content;
    return element;
  }

  function renderFilters() {
    filtersNode.replaceChildren();
    var options = [{ id: 'all', label: 'All' }].concat(categories);

    options.forEach(function (category) {
      var stateClasses = category.id === selectedCategory
        ? 'bg-amber-500 text-zinc-950'
        : 'bg-transparent text-amber-600 hover:bg-amber-500/20';
      var button = makeElement('button', 'filter-btn rounded-full border border-amber-500/90 px-4 py-2 text-sm font-semibold transition ' + stateClasses);
      button.type = 'button';
      button.dataset.filter = category.id;
      button.textContent = category.label;
      button.setAttribute('aria-pressed', String(category.id === selectedCategory));
      button.addEventListener('click', function () {
        selectedCategory = category.id;
        renderFilters();
        renderPosts();
      });
      filtersNode.appendChild(button);
    });
  }

  function createPostCard(post) {
    var category = categories.find(function (item) { return item.id === post.category; });
    var card = makeElement('article', cardClasses);
    var tag = makeElement('p', 'blog-card__tag mb-2 inline-block text-xs uppercase tracking-wider text-zinc-500', category.label);
    var title = makeElement('h2', 'mb-2 text-xl font-semibold text-zinc-900', post.title);
    var summary = makeElement('p', 'mb-3 text-zinc-700', post.summary);

    card.append(tag, title, summary);

    if (post.url) {
      var link = makeElement('a', 'font-semibold text-amber-600 hover:text-amber-500', 'Read article');
      link.href = post.url;
      card.appendChild(link);
    }

    return card;
  }

  function renderPosts() {
    gridNode.replaceChildren();
    var visiblePosts = posts.filter(function (post) {
      return selectedCategory === 'all' || post.category === selectedCategory;
    });

    visiblePosts.forEach(function (post) {
      gridNode.appendChild(createPostCard(post));
    });

    statusNode.hidden = visiblePosts.length !== 0;
    statusNode.textContent = visiblePosts.length === 0
      ? (selectedCategory === 'all' ? 'No posts are available yet.' : 'No posts found in this category.')
      : '';
  }

  fetch('data/posts.json')
    .then(function (response) {
      if (!response.ok) throw new Error('Could not load blog posts.');
      return response.json();
    })
    .then(function (data) {
      categories = Array.isArray(data.categories) ? data.categories : [];
      posts = Array.isArray(data.posts) ? data.posts.filter(function (post) {
        return post && post.title && post.summary && categories.some(function (category) {
          return category.id === post.category;
        });
      }) : [];
      categories = categories.filter(function (category) {
        return posts.some(function (post) { return post.category === category.id; });
      });

      renderFilters();
      renderPosts();
    })
    .catch(function () {
      // Keep the static article list in place when JavaScript data cannot be loaded.
      if (gridNode.children.length === 0) {
        statusNode.hidden = false;
        statusNode.textContent = 'Blog posts could not be loaded. Please try again later.';
      }
    });
})();
