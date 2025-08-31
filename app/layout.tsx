import { ReactNode, Suspense } from 'react';
import ChatBoxWrapper from '@/components/ChatBoxWrapper';
import { Inter } from 'next/font/google';
import { cn } from '@/lib/utils';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/sonner';
import { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';

import '@/styles/globals.css';
import 'react-big-calendar/lib/css/react-big-calendar.css'
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    template: '%s | Scalyx',
    default: 'Admin panel | Scalyx', 
  },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html className="h-full" suppressHydrationWarning>
      <body
        className={cn(
          'antialiased flex h-full text-base text-foreground bg-background',
          inter.className,
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          storageKey="nextjs-theme"
          enableSystem
          disableTransitionOnChange
          enableColorScheme
        >
          <TooltipProvider delayDuration={0}>
            <Suspense>{children}</Suspense>
            <Toaster />
            {/* Always render the ChatBoxWrapper client component so chat state is preserved */}
            <ChatBoxWrapper />
          </TooltipProvider>
        </ThemeProvider>       
      </body>
    </html>
  );
}
