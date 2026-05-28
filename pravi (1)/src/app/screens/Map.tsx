import { useNavigate } from 'react-router';
import { useProgress } from '../context/ProgressContext';
import { Lock, Check } from 'lucide-react';

import roomPhoto1 from '../../imports/Fotografija_sobe_1.png';

export function Map() {
  const navigate = useNavigate();
  const { visitedRooms, fragments } = useProgress();

  const rooms = [
    { id: 5, number: 5, subtitle: 'Instalacija', fragmentId: 'spomin' },
    { id: 4, number: 4, subtitle: 'Fotografska evidenca', fragmentId: 'moč' },
    { id: 1, number: 1, subtitle: 'Arhivski dokument', fragmentId: 'začetek', active: true },
    { id: 2, number: 2, subtitle: 'Umetniško delo', fragmentId: 'dvom' },
    { id: 3, number: 3, subtitle: 'Zgodovinski zapis', fragmentId: 'prostor' },
  ];

  const unlockedCount = fragments.filter(f => f.unlocked).length;

  return (
    <div className="size-full flex flex-col bg-[#1a1a1a] px-6 py-8">
      <div className="flex-1 flex flex-col">
        <h2 className="text-2xl font-light text-[#f5f5f0] mb-2 text-center">
          Zemljevid razstave
        </h2>

        <div className="text-center mb-8">
          <p className="text-sm text-[#999]">
            {unlockedCount}/5 fragmentov zbranih
          </p>
        </div>

        <div className="flex-1 flex items-center justify-center overflow-x-auto pb-4">
          <div className="relative inline-flex items-center gap-0 px-4">
            {rooms.map((room, index) => {
              const fragment = fragments.find(f => f.id === room.fragmentId);
              const isUnlocked = fragment?.unlocked || false;
              const isActive = room.active || false;

              return (
                <div key={room.id} className="flex items-center">
                  <button
                    onClick={() => navigate(`/room/${room.id}/scan`)}
                    className={`relative flex flex-col items-center px-3 py-4 rounded-2xl border-2 transition-all min-w-[70px] ${
                      isActive
                        ? 'bg-[#c84a31] bg-opacity-10 border-[#c84a31] shadow-lg shadow-[#c84a31]/20'
                        : isUnlocked
                        ? 'bg-[#252525] border-[#c84a31] border-opacity-50'
                        : 'bg-[#252525] border-[#333] hover:border-[#666]'
                    }`}
                  >
                    <div className={`size-10 rounded-full mb-2 flex items-center justify-center ${
                      isActive
                        ? 'bg-[#c84a31] bg-opacity-20'
                        : 'bg-[#1a1a1a]'
                    }`}>
                      {isUnlocked ? (
                        <Check className="size-5 text-[#c84a31]" />
                      ) : (
                        <Lock className="size-5 text-[#666]" />
                      )}
                    </div>
                    <p className={`text-base font-medium mb-1 ${
                      isActive ? 'text-[#c84a31]' : 'text-[#f5f5f0]'
                    }`}>
                      Soba {room.number}
                    </p>
                    <p className="text-[10px] text-[#999] text-center leading-tight px-1">
                      {room.subtitle}
                    </p>
                  </button>

                  {index < rooms.length - 1 && (
                    <div className="w-6 h-0.5 bg-[#333]" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-[#252525] border border-[#333] rounded-xl p-4 mb-6">
          <p className="text-sm text-[#ccc] text-center leading-relaxed">
            Začni v sobi 1 in odkleni digitalni sloj z uporabo QR ali AR oznake.
          </p>
        </div>

        <button
          onClick={() => navigate('/room/1/scan')}
          className="bg-[#c84a31] hover:bg-[#d15639] text-[#f5f5f0] px-8 py-4 rounded-full font-medium transition-colors w-full"
        >
          Odpri sobo 1
        </button>
      </div>
    </div>
  );
}
