import { basicSetup } from 'codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { EditorView } from '@codemirror/view';

const theme = EditorView.theme({
  '&': { backgroundColor: 'var(--bg)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: '.5rem' },
  '.cm-scroller': { minHeight: '12rem', fontFamily: 'Consolas, monospace' },
  '.cm-gutters': { backgroundColor: 'var(--panel)', color: 'var(--muted)', borderColor: 'var(--border)' },
  '.cm-activeLine, .cm-activeLineGutter': { backgroundColor: 'var(--panel)' },
  '.cm-content': { caretColor: 'var(--text)' }
});

export function attachEditor(textarea, host) {
  const view = new EditorView({
    doc: textarea.value,
    parent: host,
    extensions: [basicSetup, javascript(), theme,
      EditorView.contentAttributes.of({ 'aria-label': 'Código JavaScript', spellcheck: 'false' }),
      EditorView.updateListener.of(update => {
        if (update.docChanged) textarea.value = update.state.doc.toString();
      })]
  });
  textarea.hidden = true;
  return () => view.destroy();
}