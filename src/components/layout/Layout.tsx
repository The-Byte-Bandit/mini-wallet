import { ReactNode } from 'react';
import { Header } from './Header';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background md:px-9">
      <Header />
      <main className="container py-6 md:py-8">
        {children}
      </main>
    </div>
  );
};
