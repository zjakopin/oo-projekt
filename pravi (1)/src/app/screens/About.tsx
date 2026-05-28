import { Info, ExternalLink } from 'lucide-react';

export function About() {
  return (
    <div className="size-full flex flex-col bg-[#1a1a1a] px-6 py-8 overflow-auto">
      <div className="flex-1">
        <h2 className="text-2xl font-light text-[#f5f5f0] mb-8 text-center">
          O razstavi
        </h2>

        <div className="space-y-6 max-w-md mx-auto">
          <div className="bg-[#252525] border border-[#333] rounded-xl p-5">
            <div className="flex items-start gap-3 mb-4">
              <Info className="size-5 text-[#c84a31] mt-1" />
              <div>
                <h3 className="text-[#f5f5f0] font-medium mb-2">
                  Festival (ne)hvaležnosti
                </h3>
                <p className="text-sm text-[#ccc] leading-relaxed">
                  Razstava umetnika Walida Raada raziskuje odnos med spominom,
                  arhivom, zgodovino in fikcijo skozi pet različnih sob.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#252525] border border-[#333] rounded-xl p-5">
            <h3 className="text-[#f5f5f0] font-medium mb-3">O umetniku</h3>
            <p className="text-sm text-[#ccc] leading-relaxed mb-4">
              Walid Raad je libanonsko-ameriški umetnik, znan po svojem delu,
              ki preiskuje dokumentacijo, arhive in zgodovinsko spomin,
              zlasti v kontekstu vojn v Libanonu.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm text-[#c84a31] hover:text-[#d15639]"
            >
              Več o umetniku
              <ExternalLink className="size-4" />
            </a>
          </div>

          <div className="bg-[#252525] border border-[#333] rounded-xl p-5">
            <h3 className="text-[#f5f5f0] font-medium mb-3">Moderna galerija</h3>
            <p className="text-sm text-[#ccc] leading-relaxed mb-4">
              Moderna galerija v Ljubljani je osrednja slovenska institucija
              za sodobno umetnost in razstavlja dela slovenskih ter
              mednarodnih umetnikov.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm text-[#c84a31] hover:text-[#d15639]"
            >
              Obišči spletno stran
              <ExternalLink className="size-4" />
            </a>
          </div>

          <div className="bg-[#c84a31] bg-opacity-10 border border-[#c84a31] rounded-xl p-5">
            <h3 className="text-[#f5f5f0] font-medium mb-3">O aplikaciji</h3>
            <p className="text-sm text-[#ccc] leading-relaxed">
              Aplikacija "Arhiv dvoma" je hibridni vodič, zasnovan za študente
              umetnostne zgodovine in sorodnih disciplin. Povezuje fizični
              prostor razstave z digitalnimi vsebinami.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
