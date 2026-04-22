'use client'
import { useState } from "react"
import { questions } from "../data/questions";

export default function Quiz() {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answer, setAnswer] = useState('');
    const [score, setScore] = useState(0);
    const [answered, setAnswered] = useState(false);

    const finished = currentQuestion >= questions.length;
    const question = questions[currentQuestion];

    function handleAnswerClick(selected: string) {
        if (answered) return;
        setAnswer(selected);
        setAnswered(true);
        if (selected === question.answer) {
            setScore(score + 1);
        }
    }

    function handleNextQuestion() {
        setCurrentQuestion(currentQuestion + 1);
        setAnswer('');
        setAnswered(false);
    }

    function handleRestart() {
        setCurrentQuestion(0);
        setAnswer('');
        setScore(0);
        setAnswered(false);
    }

    function getOptionStyle(option: string) {
        if (!answered) {
            return 'bg-indigo-600 hover:bg-indigo-500 border-indigo-500/50 hover:scale-[1.02] text-white';
        }
        if (option === question.answer) {
            return 'bg-emerald-600 border-emerald-400 text-white scale-[1.02]';
        }
        if (option === answer && option !== question.answer) {
            return 'bg-red-600 border-red-400 text-white';
        }
        return 'bg-indigo-600/30 border-indigo-500/20 text-white/40';
    }

    if (finished) {
        const percent = (score / questions.length) * 100;
        const message = percent === 100 ? 'Perfeito!' : percent >= 60 ? 'Muito bom!' : 'Continue tentando!';

        return (
            <div className="flex flex-col flex-1 items-center justify-center min-h-screen"
                style={{ background: 'linear-gradient(135deg, #e6e6e62a 0%, #47428d4f 50%, #50499944 100%)' }}>

                <div className="flex flex-col items-center p-10 rounded-3xl max-w-md w-[90%]"
                    style={{
                        background: 'rgba(255, 255, 255, 0)',
                        backdropFilter: 'blur(16px)',
                        border: '1px solid rgba(255,255,255,0.15)',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
                    }}>

                    <h1 className="text-3xl font-bold text-white mb-2">Quiz Finalizado!</h1>
                    <p className="text-indigo-300 text-lg mb-6">{message}</p>

                    <div className="flex items-baseline gap-1 mb-6">
                        <span className="text-5xl font-bold text-white">{score}</span>
                        <span className="text-2xl text-indigo-300">/ {questions.length}</span>
                    </div>

                    <div className="w-full h-3 rounded-full mb-8 overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
                        <div className="h-full rounded-full transition-all duration-700"
                            style={{ width: `${percent}%`, background: 'linear-gradient(90deg, #818cf8, #4f46e5)' }} />
                    </div>

                    <button onClick={handleRestart}
                        className="w-full py-3 rounded-xl font-semibold text-white cursor-pointer transition-all hover:scale-[1.03] active:scale-95"
                        style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 8px 25px rgba(99,102,241,0.4)' }}>
                        Jogar Novamente
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col flex-1 items-center justify-center min-h-screen"
            style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%)' }}>

            <div className="flex flex-col w-[90%] max-w-md rounded-3xl overflow-hidden"
                style={{
                    background: 'rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
                }}>

                <div className="px-7 pt-7 pb-4">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-indigo-400 text-sm font-medium">Quiz de Vôlei</span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold text-indigo-300"
                            style={{ background: 'rgba(99,102,241,0.2)' }}>
                            {currentQuestion + 1} / {questions.length}
                        </span>
                    </div>
                    <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                        <div className="h-full rounded-full transition-all duration-500"
                            style={{
                                width: `${(currentQuestion / questions.length) * 100}%`,
                                background: 'linear-gradient(90deg, #818cf8, #4f46e5)',
                            }} />
                    </div>
                </div>

                <div className="px-7 py-5">
                    <h2 className="text-2xl font-bold text-white">{question.question}</h2>
                </div>

                <div className="px-7 pb-4 flex flex-col gap-3">
                    {question.options.map((option, i) => (
                        <button key={i}
                            onClick={() => handleAnswerClick(option)}
                            disabled={answered}
                            className={`w-full text-left py-3 px-4 rounded-xl font-medium border-2 transition-all duration-300 cursor-pointer disabled:cursor-default ${getOptionStyle(option)}`}>
                            <span className="flex items-center gap-3">
                                <span className="flex items-center justify-center w-7 h-7 rounded-lg text-sm font-bold"
                                    style={{ background: 'rgba(255,255,255,0.15)' }}>
                                    {String.fromCharCode(65 + i)}
                                </span>
                                {option}
                            </span>
                        </button>
                    ))}
                </div>

                {answered && (
                    <div className="px-7 pb-7 pt-2">
                        <div className={`flex items-center gap-2 mb-4 px-4 py-3 rounded-xl text-sm font-medium ${
                            answer === question.answer
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : 'bg-red-500/20 text-red-300 border border-red-500/30'}`}>
                            {answer === question.answer ? 'Correto!' : ` Errado! Resposta: ${question.answer}`}
                        </div>
                        <button onClick={handleNextQuestion}
                            className="w-full py-3 rounded-xl font-semibold text-white cursor-pointer transition-all hover:scale-[1.02] active:scale-95"
                            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 8px 25px rgba(99,102,241,0.35)' }}>
                            {currentQuestion < questions.length - 1 ? 'Próxima Pergunta →' : 'Ver Resultado'}
                        </button>
                    </div>
                )}

                {!answered && (
                    <div className="px-7 pb-7 pt-2 text-center">
                        <span className="text-sm text-indigo-400/60">Pontuação: {score}/{currentQuestion}</span>
                    </div>
                )}
            </div>
        </div>
    );
}
