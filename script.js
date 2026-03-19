const form = document.getElementById('promptForm');
const titleInput = document.getElementById('promptTitle');
const textInput = document.getElementById('promptText');
const list = document.getElementById('promptList');
const template = document.getElementById('promptItemTpl');
const quickAddBtn = document.getElementById('quickAddBtn');

const defaultPrompts = [
  { title: '电影感人像', text: 'cinematic portrait, soft rim light, 85mm lens, ultra detailed' },
  { title: '科技产品海报', text: 'futuristic product shot, dark background, volumetric lighting' },
];

function addPromptItem(title, text) {
  const node = template.content.cloneNode(true);
  node.querySelector('h4').textContent = title;
  node.querySelector('p').textContent = text;
  list.prepend(node);
}

defaultPrompts.forEach(({ title, text }) => addPromptItem(title, text));

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const text = textInput.value.trim();
  if (!title || !text) return;
  addPromptItem(title, text);
  form.reset();
});

quickAddBtn.addEventListener('click', () => {
  titleInput.focus();
  window.scrollTo({ top: document.getElementById('prompts').offsetTop - 80, behavior: 'smooth' });
});
