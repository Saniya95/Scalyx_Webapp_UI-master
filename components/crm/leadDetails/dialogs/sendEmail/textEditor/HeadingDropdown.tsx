// components/HeadingDropdown.tsx
import { Editor } from '@tiptap/react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ChevronDown } from 'lucide-react'
import { Level } from '@tiptap/extension-heading'

interface HeadingDropdownProps {
  editor: Editor | null
}

export default function HeadingDropdown({ editor }: HeadingDropdownProps) {
  if (!editor) {
    return null
  }

  const items = [
    { name: 'Paragraph', value: 'paragraph' },
    { name: 'Heading 1', value: 'heading', level: 1 },
    { name: 'Heading 2', value: 'heading', level: 2 },
    { name: 'Heading 3', value: 'heading', level: 3 },
    { name: 'Heading 4', value: 'heading', level: 4 },
    { name: 'Heading 5', value: 'heading', level: 5 },
    { name: 'Heading 6', value: 'heading', level: 6 },
  ]

  const getCurrentHeading = () => {
    if (editor.isActive('paragraph')) {
      return items[0]
    }
    for (let i = 1; i <= 6; i++) {
      if (editor.isActive('heading', { level: i })) {
        return items[i]
      }
    }
    return items[0]
  }

  const currentHeading = getCurrentHeading()

  const handleHeadingChange = (item: typeof items[0]) => {
    if (!editor) return
    if (item.value === 'paragraph') {
      editor.chain().focus().setParagraph().run()
    } else if (item.level) {
      editor.chain().focus().toggleHeading({ level: item.level as Level }).run()
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1 pr-2">
          {currentHeading?.name || 'Paragraph'}
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-[150px]">
        {items.map((item, index) => {
          const isActive = item.value === 'paragraph' 
            ? editor.isActive('paragraph')
            : editor.isActive('heading', { level: item.level })
            
          return (
            <DropdownMenuItem
              key={index}
              onClick={(e) => {
                e.preventDefault()
                handleHeadingChange(item)
              }}
              className={isActive ? 'bg-accent text-accent-foreground' : ''}
            >
              {item.name}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}