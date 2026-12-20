import { useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { TableKit } from '@tiptap/extension-table';
import { TextStyle, Color, FontFamily, FontSize } from '@tiptap/extension-text-style';
import TextAlign from '@tiptap/extension-text-align';
import Highlight from '@tiptap/extension-highlight';
import Image from '@tiptap/extension-image';
import { Node, mergeAttributes } from '@tiptap/core';
import { Undo2, Redo2, Bold, Italic, Underline, Strikethrough, List, ListOrdered, AlignLeft, AlignCenter, AlignRight, AlignJustify, Type, Highlighter, RemoveFormatting, ImagePlus, Table, Link, Minus, Quote, Rows3, Columns3, Trash2, FileText } from 'lucide-react';
import './quotation-editor.css';

const PageBreak = Node.create({
  name: 'pageBreak', group: 'block', atom: true,
  parseHTML: () => [{ tag: 'div[data-page-break]' }],
  renderHTML: ({ HTMLAttributes }) => ['div', mergeAttributes(HTMLAttributes, { 'data-page-break': 'true' }), 'Page break'],
  addCommands() { return { insertPageBreak: () => ({ commands }) => commands.insertContent({ type: this.name }) }; },
});

export function QuotationEditor({ onChange, initialContent = '' }) {
  const [tab, setTab] = useState('Home');
  const [, setRevision] = useState(0);
  const editor = useEditor({
    extensions: [StarterKit, TableKit, PageBreak, TextStyle, Color, FontFamily, FontSize, TextAlign.configure({ types: ['heading', 'paragraph'] }), Highlight.configure({ multicolor: true }), Image.configure({ allowBase64: true })],
    content: initialContent || '<p></p>',
    onCreate: ({ editor: current }) => onChange(current.getHTML()),
    onUpdate: ({ editor: current }) => onChange(current.getHTML()),
    onTransaction: () => setRevision((n) => n + 1),
    editorProps: { attributes: { class: 'quotation-editable', 'aria-label': 'Quotation document' } },
  });
  if (!editor) return null;
  const run = (command) => command(editor.chain().focus()).run();
  const tool = (label, Icon, command, active = false) => <button type="button" title={label} aria-label={label} aria-pressed={active} className={active ? 'ribbon-active' : ''} onMouseDown={(e) => e.preventDefault()} onClick={() => run(command)}><Icon size={18} /></button>;
  const image = (file) => {
    if (!file) return;
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 500000) return window.alert('Choose a PNG or JPEG smaller than 500 KB.');
    const reader = new FileReader();
    reader.onload = () => run((c) => c.setImage({ src: reader.result }));
    reader.readAsDataURL(file);
  };
  const words = editor.getText().trim().split(/\s+/).filter(Boolean).length;
  return <div className="word-workspace">
    <div className="word-title"><FileText size={18} /> Quotation document <span>Editing</span></div>
    <div className="word-tabs" role="tablist">{['Home', 'Insert', 'Layout'].map((name) => <button key={name} type="button" role="tab" aria-selected={tab === name} onClick={() => setTab(name)}>{name}</button>)}</div>
    <div className="word-ribbon">
      <div className="ribbon-group">{tool('Undo', Undo2, (c) => c.undo())}{tool('Redo', Redo2, (c) => c.redo())}<small>History</small></div>
      {tab === 'Home' && <>
        <div className="ribbon-group ribbon-font">
          <select aria-label="Font" defaultValue="Arial" onChange={(e) => run((c) => c.setFontFamily(e.target.value))}>{['Arial', 'Georgia', 'Times New Roman', 'Verdana', 'Courier New'].map((f) => <option key={f}>{f}</option>)}</select>
          <select aria-label="Font size" defaultValue="16px" onChange={(e) => run((c) => c.setFontSize(e.target.value))}>{[10, 12, 14, 16, 18, 20, 24, 32, 40, 48].map((n) => <option key={n} value={`${n}px`}>{n}</option>)}</select>
          <div className="ribbon-tools">{tool('Bold', Bold, (c) => c.toggleBold(), editor.isActive('bold'))}{tool('Italic', Italic, (c) => c.toggleItalic(), editor.isActive('italic'))}{tool('Underline', Underline, (c) => c.toggleUnderline(), editor.isActive('underline'))}{tool('Strike through', Strikethrough, (c) => c.toggleStrike(), editor.isActive('strike'))}
          <label title="Text color"><Type size={17} /><input type="color" aria-label="Text color" onChange={(e) => run((c) => c.setColor(e.target.value))} /></label>
          <label title="Highlight"><Highlighter size={17} /><input type="color" aria-label="Highlight color" defaultValue="#ffff00" onChange={(e) => run((c) => c.setHighlight({ color: e.target.value }))} /></label>
          {tool('Clear formatting', RemoveFormatting, (c) => c.unsetAllMarks().clearNodes())}</div><small>Font</small>
        </div>
        <div className="ribbon-group"><div className="ribbon-tools">{tool('Bullets', List, (c) => c.toggleBulletList(), editor.isActive('bulletList'))}{tool('Numbering', ListOrdered, (c) => c.toggleOrderedList(), editor.isActive('orderedList'))}{tool('Quote', Quote, (c) => c.toggleBlockquote(), editor.isActive('blockquote'))}</div>
          <div className="ribbon-tools">{[[AlignLeft, 'left'], [AlignCenter, 'center'], [AlignRight, 'right'], [AlignJustify, 'justify']].map(([Icon, a]) => <span key={a}>{tool(`Align ${a}`, Icon, (c) => c.setTextAlign(a), editor.isActive({ textAlign: a }))}</span>)}</div><small>Paragraph</small></div>
        <div className="ribbon-group"><select aria-label="Paragraph style" value={[1, 2, 3, 4].find((n) => editor.isActive('heading', { level: n })) || 'normal'} onChange={(e) => run((c) => e.target.value === 'normal' ? c.setParagraph() : c.setHeading({ level: Number(e.target.value) }))}><option value="normal">Normal</option>{[1, 2, 3, 4].map((n) => <option key={n} value={n}>Heading {n}</option>)}</select><small>Styles</small></div>
      </>}
      {tab === 'Insert' && <>
        <div className="ribbon-group"><label title="Insert picture"><ImagePlus size={20} /> Picture<input hidden type="file" accept="image/png,image/jpeg" onChange={(e) => image(e.target.files?.[0])} /></label><small>Pictures</small></div>
        <div className="ribbon-group">{tool('Insert table', Table, (c) => c.insertTable({ rows: 3, cols: 3, withHeaderRow: true }))}{tool('Add row', Rows3, (c) => c.addRowAfter())}{tool('Add column', Columns3, (c) => c.addColumnAfter())}{tool('Delete table', Trash2, (c) => c.deleteTable())}<small>Table</small></div>
        <div className="ribbon-group"><button type="button" title="Insert link" onClick={() => { const url = window.prompt('Link URL'); if (url && /^https?:\/\//i.test(url)) run((c) => c.setLink({ href: url })); }}><Link size={18} /></button>{tool('Horizontal line', Minus, (c) => c.setHorizontalRule())}<small>Links and lines</small></div>
      </>}
      {tab === 'Layout' && <div className="ribbon-group">{tool('Page break', FileText, (c) => c.insertPageBreak())}<button type="button" onClick={() => run((c) => c.setTextAlign('justify'))}><AlignJustify size={18} /></button><small>Page layout</small></div>}
    </div>
    <div className="word-desk"><div className="word-paper"><EditorContent editor={editor} /></div></div>
    <div className="word-status"><span>Quotation document</span><span>{words} words</span></div>
  </div>;
}
