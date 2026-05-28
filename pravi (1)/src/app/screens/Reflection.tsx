import { useNavigate } from 'react-router';
import { useState } from 'react';
import { useProgress } from '../context/ProgressContext';

export function Reflection() {
  const navigate = useNavigate();
  const { finalReflection, setFinalReflection } = useProgress();
  const [reflection, setReflection] = useState(finalReflection);

  const handleSave = () => {
    setFinalReflection(reflection);
    navigate('/completion');
  };

  return (
    <div className="size-full flex flex-col bg-[#1a1a1a] px-6 py-8">
      <div className="flex-1">
        <h2 className="text-2xl font-light text-[#f5f5f0] mb-8 text-center">
          Zaključni razmislek
        </h2>

        <div className="bg-[#252525] border border-[#333] rounded-xl p-5 mb-6">
          <p className="text-[#f5f5f0] mb-4 leading-relaxed">
            Ali je arhiv vedno dokaz resnice?
          </p>

          <textarea
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            placeholder="Zapiši svoj razmislek …"
            className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-3 text-[#f5f5f0] placeholder-[#666] focus:outline-none focus:border-[#c84a31] resize-none min-h-[200px]"
          />
        </div>

        <div className="bg-[#c84a31] bg-opacity-10 border border-[#c84a31] rounded-xl p-4">
          <p className="text-sm text-[#ccc] leading-relaxed">
            Tvoj razmislek bo shranjen v osebni arhiv razstave in ti bo pomagal
            pri pripravi zaključnega poročila ali razprave.
          </p>
        </div>
      </div>

      <button
        onClick={handleSave}
        disabled={!reflection.trim()}
        className="mt-6 bg-[#c84a31] hover:bg-[#d15639] disabled:bg-[#666] disabled:cursor-not-allowed text-[#f5f5f0] px-8 py-4 rounded-full font-medium transition-colors w-full"
      >
        Shrani razmislek
      </button>
    </div>
  );
}
