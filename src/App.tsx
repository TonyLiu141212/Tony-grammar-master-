/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  BookOpen, 
  Trophy, 
  RefreshCcw,
  ExternalLink,
  AlertCircle,
  Award
} from 'lucide-react';
import { QUESTIONS, ENCOURAGEMENT_MESSAGES } from './constants';
import { Question, Difficulty, GrammarCategory } from './types';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [answers, setAnswers] = useState<{ [key: string]: boolean }>({});

  const currentQuestion = QUESTIONS[currentIndex];

  const handleSelect = (option: string) => {
    if (isSubmitted) return;
    setSelectedAnswer(option);
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: isCorrect }));
    setIsSubmitted(true);
  };

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsSubmitted(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setScore(0);
    setIsFinished(false);
    setAnswers({});
  };

  const progress = ((currentIndex + (isSubmitted ? 1 : 0)) / QUESTIONS.length) * 100;

  const getEncouragement = () => {
    const ratio = score / QUESTIONS.length;
    if (ratio === 1) return ENCOURAGEMENT_MESSAGES.perfect;
    if (ratio >= 0.8) return ENCOURAGEMENT_MESSAGES.good;
    if (ratio >= 0.6) return ENCOURAGEMENT_MESSAGES.average;
    return ENCOURAGEMENT_MESSAGES.poor;
  };

  const getDifficultyColor = (diff: Difficulty) => {
    switch (diff) {
      case Difficulty.BEGINNER: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case Difficulty.INTERMEDIATE: return 'bg-amber-100 text-amber-700 border-amber-200';
      case Difficulty.ADVANCED: return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-4 font-sans">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full text-center border border-black/5"
        >
          <div className="mb-6 inline-flex p-4 bg-indigo-50 rounded-full text-indigo-600">
            <Trophy size={48} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">练习完成！</h2>
          <div className="text-5xl font-light text-indigo-600 mb-4">
            {score} <span className="text-2xl text-gray-400">/ {QUESTIONS.length}</span>
          </div>
          <p className="text-lg text-gray-600 mb-8 font-medium">{getEncouragement()}</p>
          
          <button 
            onClick={handleRestart}
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
          >
            <RefreshCcw size={20} />
            再练一次
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-gray-900 font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="bg-white border-bottom border-black/5 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
              <BookOpen size={20} />
            </div>
            <h1 className="font-bold text-lg tracking-tight">GrammarMaster</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm font-medium text-gray-500">
              得分: <span className="text-indigo-600">{score}</span>
            </div>
            <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-indigo-600"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Question Info */}
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getDifficultyColor(currentQuestion.difficulty)}`}>
                {currentQuestion.difficulty}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-600 border border-gray-200">
                {currentQuestion.category}
              </span>
              <span className="ml-auto text-sm text-gray-400 font-medium">
                题目 {currentIndex + 1} / {QUESTIONS.length}
              </span>
            </div>

            {/* Sentence Card */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-black/5">
              <p className="text-2xl md:text-3xl leading-relaxed font-medium text-gray-800">
                {currentQuestion.sentence.split('____').map((part, i, arr) => (
                  <React.Fragment key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <span className={`inline-block min-w-[120px] border-b-2 mx-2 text-center transition-all duration-300 ${
                        isSubmitted 
                          ? (answers[currentQuestion.id] ? 'text-emerald-600 border-emerald-600' : 'text-rose-600 border-rose-600')
                          : (selectedAnswer ? 'text-indigo-600 border-indigo-600' : 'text-gray-300 border-gray-300')
                      }`}>
                        {selectedAnswer || '____'}
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </p>
            </div>

            {/* Options Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentQuestion.options.map((option) => {
                const isCorrect = option === currentQuestion.correctAnswer;
                const isSelected = option === selectedAnswer;
                
                let buttonClass = "p-5 rounded-2xl text-left font-semibold transition-all flex items-center justify-between border-2 ";
                
                if (isSubmitted) {
                  if (isCorrect) {
                    buttonClass += "bg-emerald-50 border-emerald-500 text-emerald-700";
                  } else if (isSelected) {
                    buttonClass += "bg-rose-50 border-rose-500 text-rose-700";
                  } else {
                    buttonClass += "bg-white border-gray-100 text-gray-400 opacity-50";
                  }
                } else {
                  buttonClass += isSelected 
                    ? "bg-indigo-50 border-indigo-500 text-indigo-700 shadow-md" 
                    : "bg-white border-transparent hover:border-indigo-200 hover:bg-gray-50 text-gray-700 shadow-sm";
                }

                return (
                  <button
                    key={option}
                    disabled={isSubmitted}
                    onClick={() => handleSelect(option)}
                    className={buttonClass}
                  >
                    <span>{option}</span>
                    {isSubmitted && isCorrect && <CheckCircle2 size={20} className="text-emerald-500" />}
                    {isSubmitted && isSelected && !isCorrect && <XCircle size={20} className="text-rose-500" />}
                  </button>
                );
              })}
            </div>

            {/* Actions */}
            <div className="pt-4">
              {!isSubmitted ? (
                <button
                  disabled={!selectedAnswer}
                  onClick={handleSubmit}
                  className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-50 disabled:shadow-none transition-all"
                >
                  提交答案
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-black transition-all"
                >
                  {currentIndex === QUESTIONS.length - 1 ? '查看结果' : '下一题'}
                  <ChevronRight size={20} />
                </button>
              )}
            </div>

            {/* Explanation Card */}
            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-3xl p-6 shadow-sm border border-black/5 space-y-4"
                >
                  <div className="flex items-center gap-2 text-indigo-600 font-bold">
                    <AlertCircle size={20} />
                    <h3>详解卡片</h3>
                  </div>
                  
                  <div className="space-y-4 text-sm md:text-base">
                    <div>
                      <h4 className="font-bold text-gray-500 mb-1 uppercase tracking-wider text-[10px]">语法规则</h4>
                      <p className="text-gray-800 leading-relaxed">{currentQuestion.explanation.rule}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-gray-500 mb-1 uppercase tracking-wider text-[10px]">经典例句</h4>
                      <p className="text-gray-800 italic bg-gray-50 p-3 rounded-xl border-l-4 border-indigo-200">
                        "{currentQuestion.explanation.example}"
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-500 mb-1 uppercase tracking-wider text-[10px]">常见错误</h4>
                      <p className="text-rose-600">{currentQuestion.explanation.commonMistakes}</p>
                    </div>

                    {currentQuestion.explanation.link && (
                      <a 
                        href={currentQuestion.explanation.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-indigo-600 font-medium hover:underline text-sm"
                      >
                        推荐复习链接 <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Info */}
      <footer className="max-w-3xl mx-auto px-4 py-8 text-center text-gray-400 text-xs">
        <p>© 2026 GrammarMaster - 专为初中生设计的语法互动练习</p>
      </footer>
    </div>
  );
}
