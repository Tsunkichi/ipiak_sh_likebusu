import React, { useState } from 'react';
import { INITIAL_LESSONS } from './constants';
import { Lesson } from './types';
import { BookOpenIcon, WrenchScrewdriverIcon } from './components/icons';
import LearnerView from './LearnerView';
import CreatorView from './CreatorView';

type View = 'learner' | 'creator';

const App: React.FC = () => {
  const [lessons, setLessons] = useState<Lesson[]>(INITIAL_LESSONS);
  const [view, setView] = useState<View>('learner');

  return (
    <div className="min-h-screen flex flex-col items-center justify-start font-sans text-gray-200">
      <header className="w-full max-w-4xl mx-auto p-4 sticky top-0 bg-zinc-900/80 backdrop-blur-sm z-10">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-red-500 tracking-wider">IPIAK</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView('learner')}
              className={`p-2 rounded-lg transition-colors ${view === 'learner' ? 'bg-red-600 text-white' : 'text-gray-400 hover:bg-zinc-700'}`}
              aria-label="Modo Aprender"
            >
              <BookOpenIcon className="w-6 h-6" />
            </button>
            <button
              onClick={() => setView('creator')}
              className={`p-2 rounded-lg transition-colors ${view === 'creator' ? 'bg-red-600 text-white' : 'text-gray-400 hover:bg-zinc-700'}`}
              aria-label="Modo Crear"
            >
              <WrenchScrewdriverIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {view === 'learner' ? (
        <LearnerView lessons={lessons} />
      ) : (
        <CreatorView lessons={lessons} setLessons={setLessons} />
      )}
    </div>
  );
};

export default App;