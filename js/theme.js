(function () {
  var commandNode = document.getElementById('terminal-command');
  if (!commandNode || commandNode.dataset.typed === '1') {
    return;
  }

  var phrase = '$ cd /home/';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    commandNode.textContent = phrase;
    return;
  }
  var index = 0;
  commandNode.dataset.typed = '1';
  commandNode.textContent = '';

  function typeFrame() {
    if (index <= phrase.length) {
      commandNode.textContent = phrase.slice(0, index);
      index += 1;
      setTimeout(typeFrame, 85);
    }
  }

  typeFrame();
})();
