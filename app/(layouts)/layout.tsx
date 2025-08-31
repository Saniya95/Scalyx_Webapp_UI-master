'use client';

import { ChatContextProvider } from '@/components/crm/context/useChatContext';
import { Layout7 } from '../../components/layouts/main-menu';
import { ReactNode } from 'react';


export default function Layout({children}: {children: ReactNode}) {
  // const [isLoading, setIsLoading] = useState(true);

  // useEffect(() => {
  //   // Simulate short loading time
  //   const timer = setTimeout(() => {
  //     setIsLoading(false);
  //   }, 1000); // 1 second loading time

  //   return () => clearTimeout(timer);
  // }, []);

  // if (isLoading) {
  //   return <ScreenLoader />;
  // }
  
  return (
    <ChatContextProvider>
      <Layout7>
        {children}
      </Layout7>
    </ChatContextProvider>
  );
}
