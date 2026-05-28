import { useNavigate } from 'react-router';
import { useProgress } from '../context/ProgressContext';
import { Archive as ArchiveIcon, MessageSquare, FileText } from 'lucide-react';

export function Archive() {
  const navigate = useNavigate();
  const { fragments, roomAnswers } = useProgress();

  const unlockedFragments = fragments.filter((f) => f.unlocked);
  const allUnlocked = unlockedFragments.length === 5;

  return (
    <div className="size-full flex flex-col bg-[#1a1a1a] px-6 py-8 overflow-auto">
      <div className="flex-1">
        <h2 className="text-2xl font-light text-[#f5f5f0] mb-8 text-center">Moj arhiv</h2>

        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <ArchiveIcon className="size-5 text-[#c84a31]" />
            <h3 className="text-lg text-[#f5f5f0] font-medium">Zbrani fragmenti</h3>
          </div>

          <div className="space-y-3">
            {fragments.map((fragment) => (
              <div
                key={fragment.id}
                className={`rounded-xl p-4 border-2 transition-all ${
                  fragment.unlocked
                    ? 'bg-[#c84a31] bg-opacity-10 border-[#c84a31]'
                    : 'bg-[#252525] border-[#333] opacity-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[#f5f5f0] font-medium">Fragment: {fragment.name}</span>
                  {!fragment.unlocked && (
                    <span className="text-xs text-[#666]">Zaklenjeno</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {roomAnswers.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="size-5 text-[#c84a31]" />
              <h3 className="text-lg text-[#f5f5f0] font-medium">Moji odgovori</h3>
            </div>

            <div className="space-y-3">
              {roomAnswers.map((answer, index) => (
                <div
                  key={index}
                  className="bg-[#252525] border border-[#333] rounded-xl p-4"
                >
                  <p className="text-sm text-[#999] mb-2">Soba {answer.roomId}</p>
                  <p className="text-sm text-[#ccc] mb-2">{answer.question}</p>
                  <p className="text-[#f5f5f0] font-medium">{answer.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-[#252525] border border-[#333] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="size-5 text-[#c84a31]" />
            <h3 className="text-[#f5f5f0] font-medium">Moje opombe</h3>
          </div>
          <p className="text-sm text-[#666] italic">Še ni shranjenih opomb</p>
        </div>
      </div>

      {allUnlocked && (
        <button
          onClick={() => navigate('/reflection')}
          className="mt-6 bg-[#c84a31] hover:bg-[#d15639] text-[#f5f5f0] px-8 py-4 rounded-full font-medium transition-colors w-full"
        >
          Poglej povzetek
        </button>
      )}
    </div>
  );
}
