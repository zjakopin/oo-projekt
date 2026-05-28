import { useNavigate } from 'react-router';
import { Camera, Search, Archive } from 'lucide-react';

export function Onboarding() {
  const navigate = useNavigate();

  const steps = [
    {
      icon: Camera,
      title: 'Skeniraj oznako',
      description: 'V vsaki sobi poišči QR ali AR oznako.',
    },
    {
      icon: Search,
      title: 'Razišči delo',
      description: 'Odkleni opis, vprašanje in digitalni sloj.',
    },
    {
      icon: Archive,
      title: 'Zberi fragmente',
      description: 'Na koncu sestavi svoj arhiv razstave.',
    },
  ];

  return (
    <div className="size-full flex flex-col bg-[#1a1a1a] px-6 py-8">
      <div className="flex-1">
        <h2 className="text-2xl font-light text-[#f5f5f0] mb-8 text-center">
          Kako deluje?
        </h2>

        <div className="space-y-6 max-w-md mx-auto mb-12">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <div
              key={index}
              className="bg-[#252525] border border-[#333] rounded-xl p-5"
            >
              <div className="flex items-start gap-4">
                <div className="bg-[#c84a31] bg-opacity-20 p-3 rounded-lg">
                  <Icon className="size-6 text-[#c84a31]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[#f5f5f0] font-medium mb-2">{title}</h3>
                  <p className="text-sm text-[#999]">{description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => navigate('/map')}
        className="bg-[#c84a31] hover:bg-[#d15639] text-[#f5f5f0] px-8 py-4 rounded-full font-medium transition-colors w-full max-w-md mx-auto"
      >
        Začni raziskovanje
      </button>
    </div>
  );
}
