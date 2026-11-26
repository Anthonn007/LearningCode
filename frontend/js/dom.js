export function element(tag, value, attributes = {}) {
  const node = document.createElement(tag);
  if (value != null) node.textContent = value;
  for (const [name, attribute] of Object.entries(attributes)) node.setAttribute(name, attribute);
  return node;
}

export function link(label, href, className) {
  return element('a', label, className ? { href, class: className } : { href });
}

export function button(label, action, className) {
  const node = element('button', label, { type: 'button' });
  if (className) node.className = className;
  node.addEventListener('click', () => action(node));
  return node;
}

export function disclosure(label, body) {
  const node = element('details');
  node.append(element('summary', label), body);
  return node;
}

export function renderMarkdown(source, copy) {
  const article = element('article');
  let code = null;
  let list = null;
  let paragraph = [];
  function flush() {
    if (paragraph.length) article.append(element('p', paragraph.join(' ')));
    paragraph = [];
  }
  for (const line of source.split(/\r?\n/)) {
    if (line.startsWith('```')) {
      flush();
      list = null;
      if (code === null) {
        code = [];
      } else {
        const value = code.join('\n');
        const block = element('pre');
        block.append(element('code', value));
        article.append(button('Copiar código', () => copy(value)), block);
        code = null;
      }
    } else if (code !== null) {
      code.push(line);
    } else if (/^#{2,3} /.test(line)) {
      flush();
      list = null;
      const [, marks, title] = /^(#{2,3}) (.*)$/.exec(line);
      article.append(element('h' + marks.length, title));
    } else if (line.startsWith('- ')) {
      flush();
      if (!list) {
        list = element('ul');
        article.append(list);
      }
      list.append(element('li', line.slice(2)));
    } else {
      list = null;
      if (line.trim()) paragraph.push(line.trim());
      else flush();
    }
  }
  if (code !== null) {
    const block = element('pre');
    block.append(element('code', code.join('\n')));
    article.append(block);
  }
  flush();
  return article;
}
