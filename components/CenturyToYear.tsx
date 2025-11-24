import React, { useState, useEffect } from 'react';
import { HistoryProblem, FeedbackStatus } from '../types';
import { generateRandomCentury, checkYearInCentury, calculateCentury } from '../services/historyLogic';
import { getFunFact } from '../services/geminiService';
import { ArrowLeft, CheckCircle, XCircle, Sparkles, HelpCircle } from 'lucide-react';

interface Props {
  onBack: () => void;
}

export const CenturyToYear: React.FC<Props> = ({ onBack }) => {
  const [problem, setProblem] = useState<HistoryProblem | null>(null);
  const [inputYear, setInputYear] = useState<string>('');
  const [status, setStatus] = useState<FeedbackStatus>('idle');
  const [feedback, setFeedback] = useState<string>('');
  const [funFact, setFunFact] = useState<string>('');
  const [loadingFact, setLoadingFact] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    nextProblem();
  }, []);

  const nextProblem = () => {
    setProblem(generateRandomCentury());
    setInputYear('');
    setStatus('idle');
    setFeedback('');
    setFunFact('');
    setLoadingFact(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!problem) return;

    const userVal = parseInt(inputYear);
    if (isNaN(userVal)) return;

    if (checkYearInCentury(userVal, problem.century)) {
      setStatus('correct');
      setScore(s => s + 1);

      setLoadingFact(true);
      const fact = await getFunFact(problem.century, problem.isBc, userVal);
      setFunFact(fact);
      setLoadingFact(false);
    } else {
      setStatus('incorrect');
      // Calculate correct range for feedback
      const era = problem.isBc ? 'v.Chr.' : '';
      const startYear = (problem.century - 1) * 100 + 1;
      const endYear = problem.century * 100;
      const userCentury = calculateCentury(userVal);
      
      setFeedback(`Helaas! Het jaar ${userVal} valt in de ${userCentury}e eeuw.\n\nDe ${problem.century}e eeuw ${era} loopt van het jaar ${startYear} t/m ${endYear}.\nTip: Een eeuw begint altijd bij ..01 en eindigt bij ..00. Probeer een getal daartussen!`);
    }
  };

  if (!problem) return <div>Laden...</div>;

  return (
    <div className="max-w-2xl mx-auto p-4 flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-6">
        <button onClick={onBack} className="flex items-center text-gray-600 hover:text-fun-red font-bold transition">
          <ArrowLeft className="mr-2" /> Terug
        </button>
        <div className="bg-white px-4 py-2 rounded-full shadow-md font-bold text-fun-red">
          Score: {score}
        </div>
      </div>

      <div className="w-full bg-white rounded-3xl shadow-xl p-8 mb-6 text-center border-b-8 border-fun-red/20">
        <h2 className="text-2xl text-gray-500 font-bold mb-2">Noem een jaartal in de...</h2>
        <div className="text-5xl font-extrabold text-fun-red my-8">
          {problem.century}e eeuw <span className="text-3xl text-gray-400">{problem.isBc ? 'v.Chr.' : ''}</span>
        </div>

        {status !== 'correct' && (
          <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-gray-600">Jaar:</span>
              <input
                type="number"
                value={inputYear}
                onChange={(e) => setInputYear(e.target.value)}
                placeholder="1234"
                className="w-40 h-16 text-center text-3xl font-bold border-4 border-gray-200 rounded-2xl focus:border-fun-red focus:outline-none transition-colors"
                autoFocus
              />
            </div>
            
            <button
              type="submit"
              className="mt-4 bg-fun-red hover:bg-orange-400 text-white text-xl font-bold py-3 px-12 rounded-full shadow-lg transform active:scale-95 transition-all"
            >
              Checken!
            </button>
          </form>
        )}

        {status === 'incorrect' && (
          <div className="mt-6 bg-red-50 p-4 rounded-xl border-l-4 border-red-400 text-left animate-fade-in-up">
            <div className="flex items-start gap-3">
              <XCircle className="text-red-500 min-w-[24px]" />
              <div>
                <h4 className="font-bold text-red-700 text-lg">Probeer het nog eens</h4>
                <p className="text-red-600 whitespace-pre-line mt-1 text-base">{feedback}</p>
              </div>
            </div>
          </div>
        )}

        {status === 'correct' && (
          <div className="mt-6 animate-fade-in-up">
            <div className="text-green-500 font-bold text-2xl flex items-center justify-center gap-2 mb-4">
              <CheckCircle size={32} /> Super!
            </div>
            <p className="text-lg text-gray-600">
              Klopt! Het jaar {inputYear} {problem.isBc ? 'v.Chr.' : ''} valt inderdaad in de {problem.century}e eeuw {problem.isBc ? 'v.Chr.' : ''}.
            </p>

            <div className="mt-6 bg-yellow-50 p-6 rounded-2xl border-2 border-yellow-200 relative">
               <div className="absolute -top-3 -right-3 bg-yellow-400 text-white p-2 rounded-full shadow-lg">
                  <Sparkles size={24} />
               </div>
               <h3 className="font-bold text-yellow-700 mb-2 text-left">Leuk feitje:</h3>
               {loadingFact ? (
                 <p className="text-gray-400 italic">Zoeken in de geschiedenisboeken...</p>
               ) : (
                 <p className="text-gray-700 text-lg leading-relaxed">{funFact}</p>
               )}
            </div>

            <button
              onClick={nextProblem}
              className="mt-8 bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-3 px-12 rounded-full shadow-lg transform active:scale-95 transition-all"
            >
              Volgende eeuw
            </button>
          </div>
        )}
      </div>
      
      <div className="text-gray-400 text-sm max-w-md text-center bg-white/50 p-4 rounded-xl">
        <div className="flex items-center justify-center gap-2 font-bold mb-1">
             <HelpCircle size={16} /> Tip
        </div>
        De {problem.century}e eeuw begint bij {(problem.century - 1) * 100 + 1} en eindigt bij {problem.century * 100}.
      </div>
    </div>
  );
};