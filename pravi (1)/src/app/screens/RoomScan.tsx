import { useNavigate, useParams } from 'react-router';
import { useState } from 'react';
import { Scan } from 'lucide-react';

export function RoomScan() {
  const navigate = useNavigate();
  const { roomId } = useParams();
  const [scanning, setScanning] = useState(false);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      navigate(`/room/${roomId}/content`);
    }, 1500);
  };

  const roomTitles: Record<string, string> = {
    '1': 'Soba 1',
    '2': 'Soba 2',
    '3': 'Soba 3',
    '4': 'Soba 4',
    '5': 'Soba 5',
  };

  return (
    <div className="size-full flex flex-col bg-[#0f0f0f]">
      <div className="flex-1 relative">
        <div className="absolute inset-0 bg-[#0f0f0f] flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="size-16 rounded-full bg-[#252525] border border-[#333] flex items-center justify-center">
              <svg className="size-8 text-[#666]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="text-sm text-[#666]">Fotografija prostora / AR pogled</span>
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f]/80 via-transparent to-[#1a1a1a]" />

        <div className="absolute top-8 left-0 right-0 text-center z-10">
          <h2 className="text-xl font-light text-[#f5f5f0] mb-2">
            {roomTitles[roomId || '1']}
          </h2>
          <p className="text-sm text-[#f5f5f0] bg-[#0f0f0f]/60 backdrop-blur-sm px-4 py-2 rounded-full inline-block">
            Usmeri kamero v oznako ob delu.
          </p>
        </div>

        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className={`size-64 border-2 rounded-2xl ${scanning ? 'border-[#c84a31] animate-pulse' : 'border-[#666]'} relative`}>
            <div className="absolute top-0 left-0 size-8 border-l-4 border-t-4 border-[#c84a31] rounded-tl-2xl" />
            <div className="absolute top-0 right-0 size-8 border-r-4 border-t-4 border-[#c84a31] rounded-tr-2xl" />
            <div className="absolute bottom-0 left-0 size-8 border-l-4 border-b-4 border-[#c84a31] rounded-bl-2xl" />
            <div className="absolute bottom-0 right-0 size-8 border-r-4 border-b-4 border-[#c84a31] rounded-br-2xl" />

            {scanning && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Scan className="size-12 text-[#c84a31] animate-pulse" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 space-y-3">
        <button
          onClick={handleScan}
          disabled={scanning}
          className="w-full bg-[#c84a31] hover:bg-[#d15639] disabled:bg-[#666] text-[#f5f5f0] px-8 py-4 rounded-full font-medium transition-colors"
        >
          {scanning ? 'Skeniranje...' : 'Skeniraj'}
        </button>

        <button
          onClick={() => navigate(`/room/${roomId}/content`)}
          className="w-full text-[#999] hover:text-[#ccc] text-sm py-2 transition-colors"
        >
          Preskoči za demo
        </button>
      </div>
    </div>
  );
}
