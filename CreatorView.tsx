import React, { useState } from 'react';
import { Lesson } from './types';
import { TrashIcon, PlusIcon } from './components/icons';

interface CreatorViewProps {
  lessons: Lesson[];
  setLessons: React.Dispatch<React.SetStateAction<Lesson[]>>;
}

const CreatorView: React.FC<CreatorViewProps> = ({ lessons, setLessons }) => {
  const [fullSentence, setFullSentence] = useState('');
  const [sentenceWithBlank, setSentenceWithBlank] = useState('');
  const [option1, setOption1] = useState('');
  const [option2, setOption2] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleAddLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullSentence || !sentenceWithBlank || !option1 || !option2 || !correctAnswer) {
      setError('Todos los campos son obligatorios.');
      return;
    }
    if (!sentenceWithBlank.includes('______')) {
        setError('La "Frase con espacio" debe contener "______".');
        return;
    }
    if (correctAnswer !== option1 && correctAnswer !== option2) {
        setError('La respuesta correcta debe ser una de las dos opciones.');
        return;
    }

    const newLesson: Lesson = {
      id: Date.now(),
      fullSentence,
      sentenceWithBlank,
      options: [option1, option2],
      correctAnswer,
    };

    setLessons(prevLessons => [...prevLessons, newLesson]);

    // Reset form
    setFullSentence('');
    setSentenceWithBlank('');
    setOption1('');
    setOption2('');
    setCorrectAnswer('');
    setError(null);
  };

  const handleDeleteLesson = (id: number) => {
    setLessons(prevLessons => prevLessons.filter(lesson => lesson.id !== id));
  };
  
  const handleOptionChange = (value: string) => {
    setCorrectAnswer(value);
  }

  return (
    <main className="w-full max-w-4xl mx-auto p-4 flex-grow">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="bg-black/20 backdrop-blur-lg border border-zinc-800 p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-red-500 mb-6">Crear Nueva Lección</h2>
          <form onSubmit={handleAddLesson} className="space-y-4">
            <div>
              <label htmlFor="fullSentence" className="block text-sm font-medium text-gray-300 mb-1">Frase Completa</label>
              <input type="text" id="fullSentence" value={fullSentence} onChange={e => setFullSentence(e.target.value)} className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500" placeholder="Ej: Penker pujamek?" />
            </div>
            <div>
              <label htmlFor="sentenceWithBlank" className="block text-sm font-medium text-gray-300 mb-1">Frase con espacio (usar ______) </label>
              <input type="text" id="sentenceWithBlank" value={sentenceWithBlank} onChange={e => setSentenceWithBlank(e.target.value)} className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500" placeholder="Ej: ______ pujamek?" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="option1" className="block text-sm font-medium text-gray-300 mb-1">Opción 1</label>
                <input type="text" id="option1" value={option1} onChange={e => setOption1(e.target.value)} className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500" />
              </div>
              <div>
                <label htmlFor="option2" className="block text-sm font-medium text-gray-300 mb-1">Opción 2</label>
                <input type="text" id="option2" value={option2} onChange={e => setOption2(e.target.value)} className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500" />
              </div>
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Respuesta Correcta</label>
                <div className="flex gap-4">
                    <button type="button" onClick={() => handleOptionChange(option1)} disabled={!option1} className={`px-4 py-2 rounded-lg border-2 transition-colors disabled:opacity-50 ${correctAnswer === option1 ? 'bg-green-500/20 border-green-500' : 'bg-zinc-800 border-zinc-700'}`}>{option1 || 'Opción 1'}</button>
                    <button type="button" onClick={() => handleOptionChange(option2)} disabled={!option2} className={`px-4 py-2 rounded-lg border-2 transition-colors disabled:opacity-50 ${correctAnswer === option2 ? 'bg-green-500/20 border-green-500' : 'bg-zinc-800 border-zinc-700'}`}>{option2 || 'Opción 2'}</button>
                </div>
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button type="submit" className="w-full bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2">
                <PlusIcon className="w-5 h-5" />
                Añadir Lección
            </button>
          </form>
        </div>

        {/* Lessons List Section */}
        <div className="bg-black/20 backdrop-blur-lg border border-zinc-800 p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-red-500 mb-6">Lecciones Actuales ({lessons.length})</h2>
          <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
            {lessons.length > 0 ? lessons.map((lesson) => (
              <div key={lesson.id} className="bg-zinc-800 p-3 rounded-lg flex justify-between items-center">
                <p className="text-gray-300">{lesson.fullSentence}</p>
                <button onClick={() => handleDeleteLesson(lesson.id)} className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-zinc-700 transition-colors">
                  <TrashIcon className="w-5 h-5" />
                </button>
              </div>
            )) : (
                <p className="text-gray-400 text-center py-8">No hay lecciones. ¡Añade una para empezar!</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default CreatorView;
