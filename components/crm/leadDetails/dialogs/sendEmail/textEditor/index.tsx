// components/TextEditor.tsx
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import LinkExtension from '@tiptap/extension-link'
import EditorToolbar from './EditorToolbar'
import Heading from '@tiptap/extension-heading';

interface TextEditorProps {
  onContentChange: (content: string) => void;
}


export default function TextEditor({ onContentChange } : TextEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      Heading.configure({
          levels: [1, 2, 3, 4, 5, 6] 
      }),
      StarterKit.configure({
        bulletList: {
          HTMLAttributes: {
            class: 'list-disc list-outside',
          },
        },
        orderedList: {
          HTMLAttributes: {
            class: 'list-decimal list-outside ml-6',
          },
        },
        listItem: {
          HTMLAttributes: {
            class: 'leading-relaxed',
          },
        },
        blockquote: {
          HTMLAttributes: {
            class: 'border-l-4 border-gray-300 pl-4 italic',
          },
        },
      }),
      Underline,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      LinkExtension.configure({
        openOnClick: false,
        linkOnPaste: true,
        HTMLAttributes: {
          class: 'text-blue-600 underline cursor-pointer',
        },
      }),
    ],
    // content: '',
    onUpdate: ({ editor }) => {
      onContentChange(editor.getHTML())
    },
  })
  
  return (
    <div className="w-full mx-auto">
      <div className="rounded-2xl border shadow-sm overflow-hidden">
        <EditorToolbar editor={editor} />
        <div className="bg-white p-4 min-h-[200px] max-h-[400px] overflow-y-auto">
          <EditorContent
            editor={editor}
            className="focus:outline-none focus:ring-0 focus:border-0 prose prose-sm max-w-none"
          />
        </div>
      </div>
    </div>
  )
}