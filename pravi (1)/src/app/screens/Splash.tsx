import { useNavigate } from 'react-router';

export function Splash() {
  const navigate = useNavigate();

  return (
    <div className="size-full flex flex-col items-center justify-center bg-gradient-to-b from-[#0f0f0f] to-[#1a1a1a] px-8 text-center">
      <div className="mb-16">
        <h1 className="text-4xl font-light text-[#f5f5f0] mb-3 tracking-wide">
          Arhiv dvoma
        </h1>
        <p className="text-sm text-[#999] max-w-xs mx-auto leading-relaxed">
          Hibridni vodič po razstavi Walida Raada
        </p>
      </div>

      <button
        onClick={() => navigate('/introduction')}
        className="bg-[#c84a31] hover:bg-[#d15639] text-[#f5f5f0] px-10 py-4 rounded-full font-medium transition-colors shadow-lg"
      >
        Začni ogled
      </button>
    </div>
  );
}
