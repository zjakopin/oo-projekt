import { useNavigate } from 'react-router';

export function Introduction() {
  const navigate = useNavigate();

  return (
    <div className="size-full flex flex-col bg-[#1a1a1a] px-6 py-8">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto">
        <h2 className="text-2xl font-light text-[#f5f5f0] mb-6">
          Festival (ne)hvaležnosti
        </h2>

        <p className="text-[#ccc] leading-relaxed mb-8">
          Razstava raziskuje odnos med spominom, arhivom, zgodovino in fikcijo.
          Aplikacija te vodi skozi pet sob razstave in ti pomaga odkrivati digitalne
          fragmente, ki se odprejo šele v fizičnem prostoru muzeja.
        </p>

        <div className="bg-[#252525] rounded-xl p-5 border border-[#333] mb-8">
          <p className="text-sm text-[#999] italic">
            "Arhiv ni samo zbirka dokazov, ampak tudi prostor izbire, interpretacije in izpuščanja."
          </p>
        </div>
      </div>

      <button
        onClick={() => navigate('/visit-mode')}
        className="bg-[#c84a31] hover:bg-[#d15639] text-[#f5f5f0] px-8 py-4 rounded-full font-medium transition-colors w-full max-w-md mx-auto"
      >
        Nadaljuj
      </button>
    </div>
  );
}
