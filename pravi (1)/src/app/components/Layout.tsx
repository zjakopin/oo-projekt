import { Outlet, useNavigate, useLocation } from 'react-router';
import { Map, Camera, Archive, Info } from 'lucide-react';

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Map, label: 'Zemljevid', path: '/map' },
    { icon: Camera, label: 'Skeniraj', path: '/room/1/scan' },
    { icon: Archive, label: 'Arhiv', path: '/archive' },
    { icon: Info, label: 'O razstavi', path: '/about' },
  ];

  return (
    <div className="size-full flex flex-col bg-[#1a1a1a]">
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>

      <nav className="bg-[#0f0f0f] border-t border-[#2a2a2a] px-4 py-3 safe-area-inset-bottom">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {navItems.map(({ icon: Icon, label, path }) => {
            const isActive = location.pathname === path || location.pathname.startsWith(path);
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'text-[#c84a31]'
                    : 'text-[#999] hover:text-[#ccc]'
                }`}
              >
                <Icon className="size-5" />
                <span className="text-[10px] font-medium">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
