import { Outlet } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';

const RIVER_VIDEO = 'https://media.base44.com/videos/public/6a986ece80e1f6c2c4683c2e/a665c2874_Victoria_Falls_Hero.mp4';

export default function Layout() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <div className="fixed inset-0 z-0 overflow-hidden bg-[#0F2C2E]">
        <video
          src={RIVER_VIDEO}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#FAF9F6]/75" />
      </div>
      <div className="relative z-10 flex-1 flex flex-col">
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}