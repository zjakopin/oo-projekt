import { useNavigate } from 'react-router';
import { Award, Download, Share2, RotateCcw } from 'lucide-react';

export function Completion() {
  const navigate = useNavigate();

  return (
    <div className="size-full flex flex-col bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] px-6 py-8">
      <div className="flex-1 flex flex-col justify-center">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center size-20 bg-[#c84a31] bg-opacity-20 rounded-full mb-6">
            <Award className="size-10 text-[#c84a31]" />
          </div>

          <h2 className="text-2xl font-light text-[#f5f5f0] mb-4">
            Tvoj arhiv razstave je zaključen
          </h2>

          <p className="text-[#ccc] leading-relaxed mb-8 max-w-md mx-auto">
            Obiskal/a si 5 sob, zbral/a 5 fragmentov in ustvaril/a osebno
            interpretacijo razstave.
          </p>

          <div className="bg-[#c84a31] bg-opacity-10 border-2 border-[#c84a31] rounded-xl p-5 max-w-xs mx-auto">
            <p className="text-lg text-[#f5f5f0] font-medium">Raziskovalec arhiva</p>
            <p className="text-xs text-[#999] mt-1">Dosežek odklenjen</p>
          </div>
        </div>

        <div className="space-y-3 max-w-md mx-auto w-full">
          <button className="w-full flex items-center justify-center gap-3 bg-[#c84a31] hover:bg-[#d15639] text-[#f5f5f0] px-6 py-4 rounded-full font-medium transition-colors">
            <Download className="size-5" />
            Prenesi povzetek
          </button>

          <button className="w-full flex items-center justify-center gap-3 bg-[#252525] hover:bg-[#2a2a2a] border border-[#333] text-[#f5f5f0] px-6 py-4 rounded-full font-medium transition-colors">
            <Share2 className="size-5" />
            Deli z mentorjem
          </button>

          <button
            onClick={() => navigate('/map')}
            className="w-full flex items-center justify-center gap-3 bg-transparent text-[#999] hover:text-[#ccc] px-6 py-4 rounded-full font-medium transition-colors"
          >
            <RotateCcw className="size-5" />
            Ponovi ogled
          </button>
        </div>
      </div>
    </div>
  );
}
