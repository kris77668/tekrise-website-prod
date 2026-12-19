const dialog = document.querySelector('#project');
const story = dialog.querySelector('.story');
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const template = document.getElementById(button.dataset.project);
    story.replaceChildren(template.content.cloneNode(true));
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
