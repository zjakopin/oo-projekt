import { createContext, useContext, useState, ReactNode } from 'react';

interface Fragment {
  id: string;
  name: string;
  unlocked: boolean;
}

interface RoomAnswer {
  roomId: number;
  question: string;
  answer: string;
}

interface ProgressContextType {
  fragments: Fragment[];
  unlockFragment: (id: string) => void;
  roomAnswers: RoomAnswer[];
  addAnswer: (roomId: number, question: string, answer: string) => void;
  visitedRooms: number[];
  markRoomVisited: (roomId: number) => void;
  finalReflection: string;
  setFinalReflection: (reflection: string) => void;
  fragmentOrder: string[];
  setFragmentOrder: (order: string[]) => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [fragments, setFragments] = useState<Fragment[]>([
    { id: 'začetek', name: 'ZAČETEK', unlocked: false },
    { id: 'dvom', name: 'DVOM', unlocked: false },
    { id: 'prostor', name: 'PROSTOR', unlocked: false },
    { id: 'moč', name: 'MOČ', unlocked: false },
    { id: 'spomin', name: 'SPOMIN', unlocked: false },
  ]);

  const [roomAnswers, setRoomAnswers] = useState<RoomAnswer[]>([]);
  const [visitedRooms, setVisitedRooms] = useState<number[]>([]);
  const [finalReflection, setFinalReflection] = useState('');
  const [fragmentOrder, setFragmentOrder] = useState<string[]>([]);

  const unlockFragment = (id: string) => {
    setFragments(prev =>
      prev.map(f => (f.id === id ? { ...f, unlocked: true } : f))
    );
  };

  const addAnswer = (roomId: number, question: string, answer: string) => {
    setRoomAnswers(prev => [...prev, { roomId, question, answer }]);
  };

  const markRoomVisited = (roomId: number) => {
    if (!visitedRooms.includes(roomId)) {
      setVisitedRooms(prev => [...prev, roomId]);
    }
  };

  return (
    <ProgressContext.Provider
      value={{
        fragments,
        unlockFragment,
        roomAnswers,
        addAnswer,
        visitedRooms,
        markRoomVisited,
        finalReflection,
        setFinalReflection,
        fragmentOrder,
        setFragmentOrder,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within ProgressProvider');
  }
  return context;
}
