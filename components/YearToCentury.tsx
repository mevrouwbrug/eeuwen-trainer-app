import React, { useState, useEffect } from 'react';
import { HistoryProblem, FeedbackStatus } from '../types';
import { generateRandomYear } from '../services/historyLogic';
import { getFunFact } from '../services/geminiService';
import { ArrowLeft, CheckCircle, XCircle, Sparkles, HelpCircle } from 'lucide-react';

interface Props {
  onBack: () => void;
}

export const YearToCentury: React.FC<Props> = ({ onBack }) => {
  const [problem, setProblem] = useState<HistoryProblem | null>(null);
  const [inputCentury, setInputCentury] = useState<string>('');
  const [status, setStatus] = useState<FeedbackStatus>('idle');
  const [feedback, setFeedback] = useState<string>('');
  const [funFact, setFunFact] = useState<string>('');
  const [loadingFact, setLoadingFact] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    nextProblem();
  }, []);

  const nextProblem = () => {
    setProblem(generateRandomYear());
    setInputCentury('');
    setStatus('idle');
    setFeedback('');
    setFunFact('');
    setLoadingFact(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!problem) return;

    const userVal = parseInt(inputCentury);
    if (isNaN(userVal)) return;

    if (userVal === problem.century) {
      setStatus('correct');
      setScore(s => s + 1);
      
      // Fetch fun fact
      setLoadingFact(true);
      const fact = await getFunFact(problem.century, problem.isBc, problem.year);
      setFunFact(fact);
      setLoadingFact(false);
    } else {
      setStatus('incorrect');
      // Generate educational feedback
      const era = problem.isBc ? 'v.Chr.' : '';
      const hundreds = Math.floor(problem.year / 100);
      const remainder = problem.year % 100;
      const remainderStr = remainder < 10 ? `0${remainder}` : remainder;
      
      let explanation = '';
      if (remainder === 0) {
        explanation = `Het jaar ${problem.year} eindigt op 00. \nRegel: Als het op 00 eindigt, kijk je alleen naar de cijfers ervoor (${hundreds}). \nHet is dus de ${hundreds}e eeuw.`;
      } else {
        explanation = `Het jaar ${problem.year} eindigt op ${remainderStr} (niet op 00). \nRegel: Neem de eerste cijfers (${hundreds}) en tel er 1 bij op. \nSom: ${hundreds} + 1 = ${problem.century}.`;
      }
      
      setFeedback(`Jammer! Je dacht de ${userVal}e eeuw, maar het is de ${problem.century}e eeuw.\n\n${explanation}`);
    }
  };

  if (!problem) return <div>Laden...</div>;

  return (
    <div className="max-w-2xl mx-auto p-4 flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-6">
        <button onClick={onBack} className="flex items-center text-gray-600 hover:text-fun-blue font-bold transition">
          <ArrowLeft className="mr-2" /> Terug
        </button>
        <div className="bg-white px-4 py-2 rounded-full shadow-md font-bold text-fun-blue">
          Score: {score}
        </div>
      </div>

      <div className="w-full bg-white rounded-3xl shadow-xl p-8 mb-6 text-center border-b-8 border-fun-blue/20">
        <h2 className="text-2xl text-gray-500 font-bold mb-2">In welke eeuw valt dit jaar?</h2>
        <div className="text-6xl font-extrabold text-fun-blue my-8">
          {problem.year} <span className="text-4xl text-gray-400">{problem.isBc ? 'v.Chr.' : ''}</span>
        </div>

        {status !== 'correct' && (
          <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={inputCentury}
                onChange={(e) => setInputCentury(e.target.value)}
                placeholder="?"
                className="w-24 h-24 text-center text-4xl font-bold border-4 border-gray-200 rounded-2xl focus:border-fun-blue focus:outline-none transition-colors"
                autoFocus
              />
              <span className="text-2xl font-bold text-gray-600">e eeuw</span>
            </div>
            
            <button
              type="submit"
              className="mt-4 bg-fun-blue hover:bg-blue-400 text-white text-xl font-bold py-3 px-12 rounded-full shadow-lg transform active:scale-95 transition-all"
            >
              Controleren!
            </button>
          </form>
        )}

        {status === 'incorrect' && (
          <div className="mt-6 bg-red-50 p-4 rounded-xl border-l-4 border-red-400 text-left animate-fade-in-up">
            <div className="flex items-start gap-3">
              <XCircle className="text-red-500 min-w-[24px]" />
              <div>
                <h4 className="font-bold text-red-700 text-lg">Niet helemaal goed</h4>
                <p className="text-red-600 whitespace-pre-line mt-1 text-base">{feedback}</p>
              </div>
            </div>
          </div>
        )}

        {status === 'correct' && (
          <div className="mt-6 animate-fade-in-up">
            <div className="text-green-500 font-bold text-2xl flex items-center justify-center gap-2 mb-4">
              <CheckCircle size={32} /> Goed gedaan!
            </div>
            <p className="text-lg text-gray-600">
              Het jaar {problem.year} {problem.isBc ? 'v.Chr.' : ''} valt inderdaad in de <span className="font-bold">{problem.century}e eeuw {problem.isBc ? 'v.Chr.' : ''}</span>.
            </p>

            <div className="mt-6 bg-yellow-50 p-6 rounded-2xl border-2 border-yellow-200 relative">
               <div className="absolute -top-3 -right-3 bg-yellow-400 text-white p-2 rounded-full shadow-lg">
                  <Sparkles size={24} />
               </div>
               <h3 className="font-bold text-yellow-700 mb-2 text-left">Wist je dat?</h3>
               {loadingFact ? (
                 <p className="text-gray-400 italic">Een feitje opduiken uit de geschiedenis...</p>
               ) : (
                 <p className="text-gray-700 text-lg leading-relaxed">{funFact}</p>
               )}
            </div>

            <button
              onClick={nextProblem}
              className="mt-8 bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-3 px-12 rounded-full shadow-lg transform active:scale-95 transition-all"
            >
              Volgende vraag
            </button>
          </div>
        )}
      </div>
      
      <div className="text-gray-400 text-sm max-w-md text-center bg-white/50 p-4 rounded-xl">
        <div className="flex items-center justify-center gap-2 font-bold mb-1">
            <HelpCircle size={16} /> Hoe werkt het ook alweer?
        </div>
        Haal de laatste twee cijfers weg. Is het overgebleven getal groter dan 0? Tel er 1 bij op! (Behalve als het jaar op 00 eindigt).
      </div>
    </div>
  );
};