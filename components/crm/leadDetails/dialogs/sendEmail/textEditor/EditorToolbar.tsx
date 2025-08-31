// components/EditorToolbar.tsx
import { Editor } from '@tiptap/react'
import { Button } from '@/components/ui/button'
import { 
  Bold, 
  Italic, 
  Underline, 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  List, 
  ListOrdered, 
  Quote,
  Undo,
  Redo,
  Link,
  Unlink
} from 'lucide-react'
import HeadingDropdown from './HeadingDropdown'

interface EditorToolbarProps {
  editor: Editor | null
}

export default function EditorToolbar({ editor }: EditorToolbarProps) {
  if (!editor) {
    return null
  }


  const setLink = () => {
    const url = window.prompt('Enter URL:')
    
    if (url === null) {
      return
    }
    
    if (url === '') {
      editor.chain().focus().unsetLink().run()
      return
    }
    
    // Validate URL
    if (!/^https?:\/\//.test(url)) {
      editor.chain().focus().setLink({ href: `https://${url}` }).run()
    } else {
      editor.chain().focus().setLink({ href: url }).run()
    }
  }

  const toggleBulletList = (e: React.MouseEvent) => {
    e.preventDefault()
    editor.chain().focus().toggleBulletList().run()
  }

  const toggleOrderedList = (e: React.MouseEvent) => {
    e.preventDefault()
    editor.chain().focus().toggleOrderedList().run()
  }

  const toggleBlockquote = (e: React.MouseEvent) => {
    e.preventDefault()
    editor.chain().focus().toggleBlockquote().run()
  }

  const handleButtonClick = (command: () => void, e: React.MouseEvent) => {
    e.preventDefault()
    command()
  }

  return (
    <div className="flex items-center gap-1 px-2 py-1 border-b">
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => handleButtonClick(() => editor.chain().focus().undo().run(), e)}
        disabled={!editor.can().chain().focus().undo().run()}
      >
        <Undo className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => handleButtonClick(() => editor.chain().focus().redo().run(), e)}
        disabled={!editor.can().chain().focus().redo().run()}
      >
        <Redo className="h-4 w-4" />
      </Button>
      
      <div className="mx-1 h-6 w-px bg-gray-300" />
      
      <HeadingDropdown editor={editor} />
      
      <div className="mx-1 h-6 w-px bg-gray-300" />
      
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => handleButtonClick(() => editor.chain().focus().toggleBold().run(), e)}
        className={editor.isActive('bold') ? 'bg-gray-200' : ''}
      >
        <Bold className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => handleButtonClick(() => editor.chain().focus().toggleItalic().run(), e)}
        className={editor.isActive('italic') ? 'bg-gray-200' : ''}
      >
        <Italic className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => handleButtonClick(() => editor.chain().focus().toggleUnderline().run(), e)}
        className={editor.isActive('underline') ? 'bg-gray-200' : ''}
      >
        <Underline className="h-4 w-4" />
      </Button>
      
      <div className="mx-1 h-6 w-px bg-gray-300" />
      
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => handleButtonClick(() => editor.chain().focus().setTextAlign('left').run(), e)}
        className={editor.isActive({ textAlign: 'left' }) ? 'bg-gray-200' : ''}
      >
        <AlignLeft className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => handleButtonClick(() => editor.chain().focus().setTextAlign('center').run(), e)}
        className={editor.isActive({ textAlign: 'center' }) ? 'bg-gray-200' : ''}
      >
        <AlignCenter className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => handleButtonClick(() => editor.chain().focus().setTextAlign('right').run(), e)}
        className={editor.isActive({ textAlign: 'right' }) ? 'bg-gray-200' : ''}
      >
        <AlignRight className="h-4 w-4" />
      </Button>
      
      <div className="mx-1 h-6 w-px bg-gray-300" />
      
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleBulletList}
        className={editor.isActive('bulletList') ? 'bg-gray-200' : ''}
      >
        <List className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleOrderedList}
        className={editor.isActive('orderedList') ? 'bg-gray-200' : ''}
      >
        <ListOrdered className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleBlockquote}
        className={editor.isActive('blockquote') ? 'bg-gray-200' : ''}
      >
        <Quote className="h-4 w-4" />
      </Button>
      
      <div className="mx-1 h-6 w-px bg-gray-300" />
      
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => handleButtonClick(setLink, e)}
        className={editor.isActive('link') ? 'bg-gray-200' : ''}
      >
        {editor.isActive('link') ? <Unlink className="h-4 w-4" /> : <Link className="h-4 w-4" />}
      </Button>
      
    </div>
  )
}