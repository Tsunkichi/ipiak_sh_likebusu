import React, { useState, useEffect } from 'react';
import { Lesson } from './types';
import { PlayIcon, CheckIcon, XMarkIcon, ArrowLeftIcon } from './components/icons';

interface LearnerViewProps {
  lessons: Lesson[];
}

const Header: React.FC<{ 
  current: number; 
  total: number; 
  onPrevious: () => void; 
  isFirstLesson: boolean;
}> = ({ current, total, onPrevious, isFirstLesson }) => {
  const progress = total > 0 ? (current / total) * 100 : 0;
  return (
    <header className="w-full max-w-4xl mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-4">
           <button
            onClick={onPrevious}
            disabled={isFirstLesson}
            className="p-2 rounded-full text-gray-400 hover:bg-zinc-700 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Lección anterior"
          >
            <ArrowLeftIcon className="w-6 h-6" />
          </button>
        </div>
        <div className="text-sm font-semibold text-gray-400">
          {current} / {total}
        </div>
      </div>
      <div className="w-full bg-zinc-700 rounded-full h-2">
        <div
          className="bg-red-600 h-2 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </header>
  );
};

const VideoPlayer: React.FC = () => (
  <div className="w-full aspect-video bg-black rounded-2xl flex items-center justify-center mb-8 shadow-lg">
    <div className="w-20 h-20 bg-black bg-opacity-50 rounded-full flex items-center justify-center cursor-pointer group hover:bg-opacity-70 transition-all">
      <PlayIcon className="w-10 h-10 text-white group-hover:scale-110 transition-transform" />
    </div>
  </div>
);

const LearnerView: React.FC<LearnerViewProps> = ({ lessons }) => {
  const [currentLessonIndex, setCurrentLessonIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  
  useEffect(() => {
    // Reset state if lessons change (e.g., from creator view)
    // and the current index is out of bounds.
    if (currentLessonIndex >= lessons.length) {
        setCurrentLessonIndex(lessons.length > 0 ? lessons.length - 1 : 0);
    }
    setSelectedAnswer(null);
    setIsCorrect(null);
  }, [lessons]);


  const isLessonFinished = currentLessonIndex >= lessons.length;
  const currentLesson: Lesson | null = isLessonFinished || lessons.length === 0 ? null : lessons[currentLessonIndex];

  const handleSelectAnswer = (option: string) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(option);
    setIsCorrect(option === currentLesson?.correctAnswer);
  };

  const handleNext = () => {
    if (currentLessonIndex < lessons.length) {
      setCurrentLessonIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
    }
  };

  const handlePrevious = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex((prev) => prev - 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
    }
  };
  
  const handleRestart = () => {
    setCurrentLessonIndex(0);
    setSelectedAnswer(null);
    setIsCorrect(null);
  }

  const getButtonClass = (option: string) => {
    if (selectedAnswer === null) {
      return 'bg-zinc-800 text-gray-200 border-zinc-700 hover:bg-zinc-700 hover:border-red-500';
    }

    const isCorrectAnswer = option === currentLesson?.correctAnswer;
    const isSelectedAnswer = option === selectedAnswer;

    if (isCorrectAnswer) {
      return 'bg-green-500/20 text-green-300 border-green-500 cursor-not-allowed';
    }
    if (isSelectedAnswer && !isCorrectAnswer) {
      return 'bg-red-500/20 text-red-300 border-red-500 cursor-not-allowed';
    }
    
    return 'bg-zinc-800/50 text-zinc-500 border-zinc-700 cursor-not-allowed';
  };

  if (lessons.length === 0) {
    return (
        <main className="w-full max-w-2xl flex-grow flex flex-col justify-center px-4 pb-4">
            <div className="text-center p-8 bg-black/20 backdrop-blur-lg border border-zinc-800 rounded-xl shadow-2xl">
                <h2 className="text-2xl font-bold text-gray-300 mb-4">No hay lecciones</h2>
                <p className="text-gray-400">Ve al modo "Crear" para añadir la primera lección.</p>
            </div>
        </main>
    );
  }

  return (
    <>
      <div className="w-full flex flex-col flex-grow">
          <Header 
            current={isLessonFinished ? lessons.length : currentLessonIndex} 
            total={lessons.length} 
            onPrevious={handlePrevious}
            isFirstLesson={currentLessonIndex === 0}
          />
          <main className="w-full max-w-2xl flex-grow flex flex-col justify-center px-4 pb-4 mx-auto">
            {isLessonFinished ? (
              <div className="text-center p-8 bg-black/20 backdrop-blur-lg border border-zinc-800 rounded-xl shadow-2xl">
                <h2 className="text-3xl font-bold text-red-500 mb-4">¡Completado!</h2>
                <p className="text-gray-300 mb-6">Has terminado todas las lecciones. ¡Excelente trabajo!</p>
                <button
                  onClick={handleRestart}
                  className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors"
                >
                  Volver a empezar
                </button>
              </div>
            ) : currentLesson && (
                <div className="w-full bg-black/20 backdrop-blur-lg border border-zinc-800 p-8 rounded-2xl shadow-2xl shadow-red-900/10">
                  <VideoPlayer />
                  <div className="text-center mb-8">
                    <p className="text-2xl md:text-3xl text-gray-200 tracking-wider">
                      {currentLesson.sentenceWithBlank.split("______")[0]}
                      <span className={`font-bold border-b-2 mx-2 inline-block min-w-[6rem] text-center px-2 py-1 rounded-md transition-colors ${
                          selectedAnswer === null ? 'border-zinc-600 text-zinc-500' :
                          isCorrect ? 'bg-green-500/10 text-green-400 border-green-500' : 'bg-red-500/10 text-red-400 border-red-500'
                      }`}>
                          {selectedAnswer || '...'}
                      </span>
                      {currentLesson.sentenceWithBlank.split("______")[1]}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentLesson.options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleSelectAnswer(option)}
                        disabled={selectedAnswer !== null}
                        className={`w-full text-lg font-semibold p-4 border-2 rounded-xl transition-all duration-200 flex items-center justify-center gap-3 ${getButtonClass(option)}`}
                      >
                        {option}
                         {selectedAnswer !== null && option === currentLesson.correctAnswer && <CheckIcon className="w-6 h-6" />}
                         {selectedAnswer !== null && selectedAnswer === option && option !== currentLesson.correctAnswer && <XMarkIcon className="w-6 h-6" />}
                      </button>
                    ))}
                  </div>
                </div>
            )}
          </main>
      </div>

      {selectedAnswer !== null && !isLessonFinished && (
        <div className={`w-full transition-transform duration-300 bg-zinc-900/80 backdrop-blur-sm border-t ${isCorrect ? 'border-green-500' : 'border-red-500'}`}>
          <div className="max-w-2xl mx-auto flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              {isCorrect ? <CheckIcon className="w-8 h-8 text-green-400"/> : <XMarkIcon className="w-8 h-8 text-red-400"/>}
              <div>
                <p className={`text-xl font-bold ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                  {isCorrect ? '¡Correcto!' : 'Incorrecto'}
                </p>
                  {!isCorrect && <p className="text-gray-300">La respuesta correcta es: <span className="font-bold">{currentLesson?.correctAnswer}</span></p>}
              </div>
            </div>
            <button
              onClick={handleNext}
              className="px-10 py-3 bg-white text-lg font-bold rounded-lg hover:bg-stone-200 transition-colors"
              style={{color: isCorrect ? '#16a34a' : '#dc2626'}}
            >
              Siguiente
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default LearnerView;
