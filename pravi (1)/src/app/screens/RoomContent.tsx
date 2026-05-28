import { useNavigate, useParams } from 'react-router';
import { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { Lock, Unlock } from 'lucide-react';

import roomPhoto1 from '../../imports/Fotografija_sobe_1.png';
import objectPhoto1 from '../../imports/Fotografija_objekta_1.png';
import objectPhoto2 from '../../imports/Fotografija_objekta_2.png';
import objectPhoto3 from '../../imports/Fotografija_objekta_3.png';

export function RoomContent() {
  const navigate = useNavigate();
  const { roomId } = useParams();
  const { unlockFragment, addAnswer, markRoomVisited, setFragmentOrder } = useProgress();
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [memoryCards, setMemoryCards] = useState<{ id: number; label: string; flipped: boolean }[]>([]);

  const roomData: Record<
    string,
    {
      title: string;
      description: string;
      fragmentId: string;
      fragmentName: string;
      question?: string;
      options?: string[];
      memoryGame?: boolean;
      ordering?: boolean;
      hasObjectGallery?: boolean;
      objects?: Array<{ image: string; title: string; subtitle: string }>;
    }
  > = {
    '1': {
      title: 'Soba 1: Uvod v arhiv',
      description:
        'V prvi sobi razstava odpre vprašanje, kako nastajajo zgodbe, ki jim pravimo zgodovina. Arhiv ni samo zbirka dokazov, ampak tudi prostor izbire, interpretacije in izpuščanja.',
      fragmentId: 'začetek',
      fragmentName: 'ZAČETEK',
      hasObjectGallery: true,
      objects: [
        { image: objectPhoto1, title: 'Arhivski dokument', subtitle: 'Zgodovinski zapis' },
        { image: objectPhoto2, title: 'Fotografska evidenca', subtitle: 'Vizualni dokument' },
        { image: objectPhoto3, title: 'Instalacija spomina', subtitle: 'Umetniško delo' },
      ],
      question: 'Katerega od objektov bi najprej raziskal/a?',
      options: ['Arhivski dokument', 'Fotografska evidenca', 'Instalacija spomina'],
    },
    '2': {
      title: 'Soba 2: Spomin in dokument',
      description:
        'Ta soba raziskuje napetost med osebnim spominom in dokumentom. Dokument lahko deluje objektivno, vendar je vedno odvisen od konteksta, avtorja in načina prikaza.',
      fragmentId: 'dvom',
      fragmentName: 'DVOM',
      question: 'Kaj te najbolj prepriča, da je nekaj resnično?',
      options: ['datum', 'arhivska fotografija', 'uradni jezik', 'zaupanje v institucijo'],
    },
    '3': {
      title: 'Soba 3: Mesto kot sled',
      description:
        'Prostor mesta lahko deluje kot arhiv. Stavbe, praznine, fotografije in poti nosijo sledi zgodovine, ki niso vedno vidne na prvi pogled.',
      fragmentId: 'prostor',
      fragmentName: 'PROSTOR',
      memoryGame: true,
    },
    '4': {
      title: 'Soba 4: Institucija in moč',
      description:
        'Razstava odpira vprašanje, kdo ima moč ustvarjati, hraniti in razlagati zgodovino. Muzej, arhiv in umetnik niso nevtralni opazovalci, ampak sodelujejo pri oblikovanju pomena.',
      fragmentId: 'moč',
      fragmentName: 'MOČ',
      question: 'Kdo po tvojem mnenju najbolj vpliva na pomen umetniškega dela?',
      options: ['umetnik', 'muzej', 'obiskovalec', 'zgodovinski kontekst'],
    },
    '5': {
      title: 'Soba 5: Tvoj arhiv',
      description:
        'V zadnji sobi obiskovalec poveže zbrane fragmente v osebno interpretacijo razstave.',
      fragmentId: 'spomin',
      fragmentName: 'SPOMIN',
      ordering: true,
    },
  };

  const room = roomData[roomId || '1'];

  const handleSaveFragment = () => {
    if (selectedAnswer && room.question) {
      addAnswer(Number(roomId), room.question, selectedAnswer);
    }
    unlockFragment(room.fragmentId);
    markRoomVisited(Number(roomId));

    const nextRoom = Number(roomId) + 1;
    if (nextRoom <= 5) {
      navigate('/map');
    } else {
      navigate('/archive');
    }
  };

  const initMemoryGame = () => {
    setMemoryCards([
      { id: 1, label: 'prostor', flipped: false },
      { id: 2, label: 'sled', flipped: false },
      { id: 3, label: 'spomin', flipped: false },
      { id: 4, label: 'izbris', flipped: false },
    ]);
  };

  if (room.memoryGame && memoryCards.length === 0) {
    initMemoryGame();
  }

  const handleCardFlip = (id: number) => {
    setMemoryCards((prev) =>
      prev.map((card) => (card.id === id ? { ...card, flipped: !card.flipped } : card))
    );
  };

  const [fragmentOrderLocal, setFragmentOrderLocal] = useState<string[]>([
    'Začetek',
    'Dvom',
    'Prostor',
    'Moč',
    'Spomin',
  ]);

  const handleOrderSave = () => {
    setFragmentOrder(fragmentOrderLocal);
    handleSaveFragment();
  };

  const getRoomPhoto = (id: string) => {
    if (id === '1') return roomPhoto1;
    return null;
  };

  const roomPhoto = getRoomPhoto(roomId || '1');

  return (
    <div className="size-full flex flex-col bg-[#1a1a1a] overflow-auto">
      <div className="flex-1">
        <div className="relative aspect-[4/3] bg-[#0f0f0f] border-b border-[#333] overflow-hidden">
          {roomPhoto ? (
            <>
              <img
                src={roomPhoto}
                alt={`Fotografija sobe ${roomId}`}
                className="absolute inset-0 size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f]/60 via-transparent to-[#1a1a1a]/90" />
            </>
          ) : (
            <>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#1a1a1a]/80" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="size-12 rounded-full bg-[#252525] border border-[#333] flex items-center justify-center">
                  <svg className="size-6 text-[#666]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-sm text-[#666]">Fotografija sobe {roomId}</span>
              </div>
            </>
          )}
          <div className="absolute top-4 left-4 right-4">
            <div className="flex items-center gap-2">
              <Unlock className="size-4 text-[#f5f5f0]" />
              <span className="text-xs text-[#f5f5f0] font-medium">Digitalni sloj odklenjen</span>
            </div>
          </div>
        </div>

        <div className="px-6 py-6">
          <h2 className="text-2xl font-light text-[#f5f5f0] mb-4">{room.title}</h2>

          <p className="text-[#ccc] leading-relaxed mb-6">{room.description}</p>
        </div>

        <div className="px-6">

        {room.hasObjectGallery && room.objects && (
          <div className="mb-8">
            <h3 className="text-lg text-[#f5f5f0] font-medium mb-4">Objekti v sobi {roomId}</h3>
            <div className="grid grid-cols-3 gap-3">
              {room.objects.map((obj, index) => (
                <div
                  key={index}
                  className="bg-[#252525] border border-[#333] rounded-xl overflow-hidden"
                >
                  <div className="relative aspect-square bg-[#0f0f0f]">
                    <img
                      src={obj.image}
                      alt={obj.title}
                      className="absolute inset-0 size-full object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-[#f5f5f0] font-medium mb-1 leading-tight">{obj.title}</p>
                    <p className="text-[10px] text-[#999] leading-tight">{obj.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {room.memoryGame && (
          <div className="mb-6">
            <h3 className="text-lg text-[#f5f5f0] mb-4">Obrni kartice in poišči povezan par pojmov.</h3>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {memoryCards.map((card) => (
                <button
                  key={card.id}
                  onClick={() => handleCardFlip(card.id)}
                  className={`aspect-square rounded-xl border-2 transition-all ${
                    card.flipped
                      ? 'bg-[#c84a31] border-[#c84a31] text-[#f5f5f0]'
                      : 'bg-[#252525] border-[#333] text-[#666]'
                  } flex items-center justify-center font-medium`}
                >
                  {card.flipped ? card.label : '?'}
                </button>
              ))}
            </div>
          </div>
        )}

        {room.ordering && (
          <div className="mb-6">
            <h3 className="text-lg text-[#f5f5f0] mb-4">
              Uredi zbrane fragmente v zaporedje, ki zate najbolje opisuje razstavo.
            </h3>
            <div className="space-y-3 mb-6">
              {fragmentOrderLocal.map((fragment, index) => (
                <div
                  key={index}
                  className="bg-[#252525] border border-[#333] rounded-xl p-4 flex items-center gap-3"
                >
                  <span className="text-[#666] font-medium">{index + 1}.</span>
                  <span className="text-[#f5f5f0]">{fragment}</span>
                </div>
              ))}
            </div>
          </div>
        )}

{room.question && (
          <div className="mb-6">
            <h3 className="text-[#f5f5f0] font-medium mb-4">{room.question}</h3>

            <div className={room.hasObjectGallery ? "grid grid-cols-3 gap-3" : "space-y-3"}>
              {room.hasObjectGallery && room.objects ? (
                room.objects.map((obj, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedAnswer(room.options?.[index] || '')}
                    className={`rounded-xl border-2 transition-all overflow-hidden ${
                      selectedAnswer === room.options?.[index]
                        ? 'border-[#c84a31] ring-2 ring-[#c84a31] ring-opacity-30'
                        : 'border-[#333] hover:border-[#666]'
                    }`}
                  >
                    <div className="relative aspect-square bg-[#0f0f0f]">
                      <img
                        src={obj.image}
                        alt={obj.title}
                        className="absolute inset-0 size-full object-cover"
                      />
                      {selectedAnswer === room.options?.[index] && (
                        <div className="absolute inset-0 bg-[#c84a31] bg-opacity-30 flex items-center justify-center">
                          <div className="size-8 rounded-full bg-[#c84a31] flex items-center justify-center">
                            <svg className="size-5 text-[#f5f5f0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="p-3 bg-[#252525]">
                      <p className="text-xs text-[#f5f5f0] font-medium leading-tight">{obj.title}</p>
                    </div>
                  </button>
                ))
              ) : (
                room.options?.map((option) => (
                  <button
                    key={option}
                    onClick={() => setSelectedAnswer(option)}
                    className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                      selectedAnswer === option
                        ? 'bg-[#c84a31] bg-opacity-20 border-[#c84a31] text-[#f5f5f0]'
                        : 'bg-[#1a1a1a] border-[#333] text-[#ccc] hover:border-[#666]'
                    }`}
                  >
                    {option}
                  </button>
                ))
              )}
            </div>
          </div>
        )}

        <div className="bg-[#c84a31] bg-opacity-10 border border-[#c84a31] rounded-xl p-4 flex items-center gap-3 mb-6">
          <Lock className="size-5 text-[#c84a31]" />
          <div>
            <p className="text-sm text-[#f5f5f0] font-medium">Fragment odklenjen</p>
            <p className="text-xs text-[#999]">Fragment: {room.fragmentName}</p>
          </div>
        </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <button
          onClick={room.ordering ? handleOrderSave : handleSaveFragment}
          disabled={!room.memoryGame && !room.ordering && !selectedAnswer}
          className="bg-[#c84a31] hover:bg-[#d15639] disabled:bg-[#666] disabled:cursor-not-allowed text-[#f5f5f0] px-8 py-4 rounded-full font-medium transition-colors w-full"
        >
          {room.ordering ? 'Zaključi arhiv' : 'Shrani fragment'}
        </button>
      </div>
    </div>
  );
}
