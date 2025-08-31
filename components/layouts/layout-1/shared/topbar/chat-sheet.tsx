"use client";
import { ReactNode, useState } from 'react';
import {
  Calendar,
  CheckCheck,
  MoreVertical,
  Settings2,
  Smile,
  List,
  Settings,
  Shield,
  Upload,
  Users,
  Minimize2,
  MessageCircle,
  Paperclip,
  Image as ImageIcon,
  Send,
} from 'lucide-react';
import Link from 'next/link';
import { toAbsoluteUrl } from '@/lib/helpers';
import { cn } from '@/lib/utils';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarIndicator,
  AvatarStatus,
} from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { AvatarGroup }  from '@/components/layouts/layout-1/shared/common/avatar-group';

interface Message {
  avatar: string;
  text: string;
  time: string;
  in?: boolean;
  out?: boolean;
  read?: boolean;
}

export function ChatSheet({ trigger }: { trigger: ReactNode }) {
  const [emailInput, setEmailInput] = useState('');
  // Closed by default; show only the floating circle until clicked
  const [minimized, setMinimized] = useState(true);
  const [open, setOpen] = useState(false);
  const messages: Message[] = [
    {
      avatar: '/media/avatars/300-5.png',
      time: '14:04',
      text: 'Hello! <br> Next week we are closing the project. Do You have questions?',
      in: true,
    },
    {
      avatar: '/media/avatars/300-2.png',
      text: 'This is excellent news!',
      time: '14:08',
      read: true,
      out: true,
    },
    {
      avatar: '/media/avatars/300-4.png',
      time: '14:26',
      text: 'I have checked the features, can not wait to demo them!',
      in: true,
    },
    {
      avatar: '/media/avatars/300-1.png',
      time: '15:09',
      text: 'I have looked over the rollout plan, and everything seems spot on. I am ready on my end and can not wait for the user feedback.',
      in: true,
    },
    {
      avatar: '/media/avatars/300-2.png',
      text: "Haven't seen the build yet, I'll look now.",
      time: '15:52',
      read: false,
      out: true,
    },
    {
      avatar: '/media/avatars/300-2.png',
      text: 'Checking the build now',
      time: '15:52',
      read: false,
      out: true,
    },
    {
      avatar: '/media/avatars/300-4.png',
      time: '17:40',
      text: 'Tomorrow, I will send the link for the meeting',
      in: true,
    },
  ];

  // TEST BUTTON FOR DEBUGGING
  if (typeof window !== 'undefined') {
    window.testMinimize = () => setMinimized(true);
  }

  if (minimized) {
    return (
      <button
        onClick={() => { setMinimized(false); setOpen(true); }}
        style={{
          position: 'fixed',
          bottom: 40,
          right: 40,
          zIndex: 1100,
          width: 60,
          height: 60,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #4f8cff 60%, #a0e7e5 100%)',
          boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: 'none',
          cursor: 'pointer',
        }}
        aria-label="Open Chat"
      >
        <MessageCircle color="#fff" size={32} />
      </button>
    );
  }

  if (!open) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 20,
        right: 20,
        width: 370,
        height: '90vh',
        background: '#f6fcff',
        border: '1px solid #90caf9',
        borderRadius: 12,
        zIndex: 1100,
        boxShadow: '0 2px 24px rgba(0,0,0,0.10)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '8px 12px',
        borderBottom: '1px solid #90caf9',
        background: '#f6fcff',
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
      }}>
        <span style={{ fontWeight: 600, fontSize: 15 }}>Scalyx Intelligence</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {/* Top-right extra buttons as per reference */}
          <button
            onClick={() => console.log('Smile clicked')}
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              border: '1px solid #90caf9',
              background: '#fff',
              color: '#1976d2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
            aria-label="Reactions"
          >
            <Smile size={16} />
          </button>
          <button
            onClick={() => console.log('List clicked')}
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              border: '1px solid #90caf9',
              background: '#fff',
              color: '#1976d2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
            aria-label="History"
          >
            <List size={16} />
          </button>
          <button
            onClick={() => console.log('Settings clicked')}
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              border: '1px solid #90caf9',
              background: '#fff',
              color: '#1976d2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
            aria-label="Settings"
          >
            <Settings size={16} />
          </button>
          <button
            onClick={() => { console.log('Minimize clicked'); setMinimized(true); }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
            aria-label="Minimize Chat"
            tabIndex={0}
          >
            <Minimize2 size={20} />
          </button>
        </div>
      </div>
      <div style={{ flex: 1, padding: 12, overflowY: 'auto', background: '#f6fcff' }}>
        <div style={{ color: '#1976d2', fontWeight: 500, marginBottom: 8 }}>
          Good Morning! How Can I Help You?
        </div>
        {messages.map((message, index) =>
          message.out ? (
            <div
              key={index}
              className="flex items-end justify-end gap-3 px-5"
            >
              <div className="flex flex-col gap-1">
                <div
                  className="bg-primary text-primary-foreground text-sm font-medium p-3 rounded-lg shadow-xs"
                  dangerouslySetInnerHTML={{ __html: message.text }}
                />
                <div className="flex items-center justify-end gap-1">
                  <span className="text-xs text-secondary-foreground">
                    {message.time}
                  </span>
                  <CheckCheck
                    className={cn(
                      'w-4 h-4',
                      message.read
                        ? 'text-green-500'
                        : 'text-muted-foreground',
                    )}
                  />
                </div>
              </div>
              <div className="relative">
                <Avatar className="size-9">
                  <AvatarImage
                    src={toAbsoluteUrl('/media/avatars//300-2.png')}
                    alt=""
                  />
                  <AvatarFallback>CH</AvatarFallback>
                  <AvatarIndicator className="-end-2 -bottom-2">
                    <AvatarStatus variant="online" className="size-2.5" />
                  </AvatarIndicator>
                </Avatar>
              </div>
            </div>
          ) : message.in ? (
            <div key={index} className="flex items-end gap-3 px-5">
              <Avatar className="size-9">
                <AvatarImage src={toAbsoluteUrl(message.avatar)} alt="" />
                <AvatarFallback>CH</AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-1">
                <div
                  className="bg-accent/50 text-secondary-foreground text-sm font-medium p-3 rounded-lg shadow-xs"
                  dangerouslySetInnerHTML={{ __html: message.text }}
                />
                <span className="text-xs text-muted-foreground">
                  {message.time}
                </span>
              </div>
            </div>
          ) : null,
        )}
      </div>
      <div style={{ padding: 12, borderTop: '1px solid #90caf9', background: '#f6fcff' }}>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            value={emailInput}
            onChange={e => setEmailInput(e.target.value)}
            placeholder="Ask anything"
            style={{
              width: '100%',
              padding: '10px 12px',
              paddingRight: 120,
              borderRadius: 20,
              border: '1px solid #90caf9',
              outline: 'none',
              fontSize: 15,
              background: '#fff',
            }}
          />
          <div
            style={{
              position: 'absolute',
              right: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <button
              onClick={() => console.log('Attach clicked')}
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                border: '1px solid #90caf9',
                background: '#fff',
                color: '#1976d2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
              aria-label="Attach"
            >
              <Paperclip size={16} />
            </button>
            <button
              onClick={() => console.log('Image clicked')}
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                border: '1px solid #90caf9',
                background: '#fff',
                color: '#1976d2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
              aria-label="Image"
            >
              <ImageIcon size={16} />
            </button>
            <button
              onClick={() => { console.log('Send clicked'); }}
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                border: '1px solid #90caf9',
                background: 'linear-gradient(135deg, #4f8cff 60%, #a0e7e5 100%)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 6px rgba(0,0,0,0.12)'
              }}
              aria-label="Send"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
