import { useBodyClass } from '@/hooks/use-body-class';
import { Header } from './header';


export function Main({ children }: { children: React.ReactNode }) {


  // Using the custom hook to set multiple CSS variables and class properties
  useBodyClass(`
    [--header-height:60px]  
    lg:[--header-height:80px]
    [--header-height-sticky:70px]  
  `);

  return (
    <div className="flex grow flex-col bg-gray-50">
      <div className='fixed top-0 left-0 w-full z-50'>
        <Header />
      </div>
      <div className='mt-[75px]'>
        {children}
      </div>
      {/* <Footer /> */}
    </div>
  );
};
