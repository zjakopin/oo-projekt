import { useNavigate } from 'react-router';
import { GraduationCap, User, Users } from 'lucide-react';

export function VisitMode() {
  const navigate = useNavigate();

  const modes = [
    {
      id: 'study',
      icon: GraduationCap,
      title: 'Študijski ogled',
      description: 'Poglobljena izkušnja z izobraževalnimi vsebinami',
    },
    {
      id: 'solo',
      icon: User,
      title: 'Samostojni ogled',
      description: 'Raziskuj razstavo v svojem tempu',
    },
    {
      id: 'guided',
      icon: Users,
      title: 'Vodeni ogled',
      description: 'Sledenje predlaganemu zaporedju',
    },
  ];

  return (
    <div className="size-full flex flex-col bg-[#1a1a1a] px-6 py-8">
      <div className="flex-1">
        <h2 className="text-2xl font-light text-[#f5f5f0] mb-8 text-center">
          Izberi način ogleda
        </h2>

        <div className="space-y-4 max-w-md mx-auto">
          {modes.map(({ id, icon: Icon, title, description }) => (
            <button
              key={id}
              onClick={() => navigate('/onboarding')}
              className="w-full bg-[#252525] hover:bg-[#2a2a2a] border border-[#333] hover:border-[#c84a31] rounded-xl p-5 text-left transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="bg-[#1a1a1a] p-3 rounded-lg group-hover:bg-[#c84a31] transition-colors">
                  <Icon className="size-6 text-[#c84a31] group-hover:text-[#f5f5f0]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[#f5f5f0] font-medium mb-1">{title}</h3>
                  <p className="text-sm text-[#999]">{description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
