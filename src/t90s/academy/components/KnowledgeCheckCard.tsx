import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import type { TranslationDictionary } from '../../i18n';
import type { AcademyQuizQuestion, Language } from '../../types';

interface Props {
  lessonId: string;
  quiz: AcademyQuizQuestion[];
  lang: Language;
  t: TranslationDictionary;
  onAllCorrect?: (lessonId: string) => void;
}

export const KnowledgeCheckCard: React.FC<Props> = ({
  lessonId,
  quiz,
  lang,
  t,
  onAllCorrect,
}) => {
  const isRtl = lang === 'ar';
  const [selectedMap, setSelectedMap] = useState<Record<string, number>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});

  const correctCount = quiz.reduce((acc, q) => {
    if (checkedMap[q.id] && selectedMap[q.id] === q.correctIndex) return acc + 1;
    return acc;
  }, 0);

  const handleCheck = (q: AcademyQuizQuestion) => {
    if (selectedMap[q.id] === undefined) return;
    const nextChecked = { ...checkedMap, [q.id]: true };
    setCheckedMap(nextChecked);

    const allPassed = quiz.every(
      (item) => nextChecked[item.id] && selectedMap[item.id] === item.correctIndex
    );
    if (allPassed) {
      onAllCorrect?.(lessonId);
    }
  };

  const handleRetry = (qId: string) => {
    setCheckedMap((prev) => {
      const copy = { ...prev };
      delete copy[qId];
      return copy;
    });
    setSelectedMap((prev) => {
      const copy = { ...prev };
      delete copy[qId];
      return copy;
    });
  };

  return (
    <section className="border border-[#D8D5CC] bg-[#FAF9F6]">
      <div className="px-4 py-2.5 border-b border-[#D8D5CC] bg-[#F4F3EF] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-[#FF4D1C]" />
          <h3 className="text-[12px] font-semibold text-[#1A1B1E]">
            {t.academyKnowledgeCheck}
          </h3>
        </div>
        <span className="font-mono-tech text-[11px] font-semibold text-[#0284C7]" dir="ltr">
          {t.academyQuizScore}: {correctCount} / {quiz.length}
        </span>
      </div>

      <div className="divide-y divide-[#ECEAE3]">
        {quiz.map((q, qIdx) => {
          const picked = selectedMap[q.id];
          const isChecked = Boolean(checkedMap[q.id]);
          const isCorrect = isChecked && picked === q.correctIndex;
          const options = isRtl ? q.optionsAr : q.optionsEn;

          return (
            <div key={q.id} className="p-4 space-y-3">
              <div className="text-[13px] font-semibold text-[#1A1B1E]">
                <span className="font-mono-tech text-[#FF4D1C] me-2" dir="ltr">
                  Q{qIdx + 1}.
                </span>
                {isRtl ? q.questionAr : q.questionEn}
              </div>

              <div className="space-y-1.5">
                {options.map((opt, optIdx) => {
                  const active = picked === optIdx;
                  const showRight = isChecked && optIdx === q.correctIndex;
                  const showWrong = isChecked && active && optIdx !== q.correctIndex;

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isChecked}
                      onClick={() => setSelectedMap((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`w-full text-start px-3 py-2 text-[12px] border flex items-center justify-between gap-2 transition-colors ${
                        showRight
                          ? 'border-[#15803D] bg-[#F0FDF4] text-[#14532D]'
                          : showWrong
                          ? 'border-[#B91C1C] bg-[#FEF2F2] text-[#7F1D1D]'
                          : active
                          ? 'border-[#1A1B1E] bg-[#1A1B1E] text-white'
                          : 'border-[#D8D5CC] bg-[#F4F3EF] text-[#1A1B1E] hover:border-[#1A1B1E]'
                      }`}
                    >
                      <span>{opt}</span>
                      {showRight && <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />}
                      {showWrong && <XCircle className="w-4 h-4 text-[#B91C1C] shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                {!isChecked ? (
                  <button
                    type="button"
                    disabled={picked === undefined}
                    onClick={() => handleCheck(q)}
                    className={`px-3 py-1.5 text-[11px] font-semibold border transition-colors ${
                      picked !== undefined
                        ? 'border-[#FF4D1C] bg-[#FF4D1C] text-white hover:bg-[#1A1B1E] hover:border-[#1A1B1E]'
                        : 'border-[#D8D5CC] bg-[#ECEAE3] text-[#7E8087] cursor-not-allowed'
                    }`}
                  >
                    {t.academyCheckAnswer}
                  </button>
                ) : (
                  <div className="w-full space-y-2">
                    <div
                      className={`p-2.5 border text-[12px] leading-relaxed ${
                        isCorrect
                          ? 'border-[#15803D] bg-[#F0FDF4] text-[#14532D]'
                          : 'border-[#B91C1C] bg-[#FEF2F2] text-[#7F1D1D]'
                      }`}
                    >
                      <span className="font-semibold me-1.5">
                        {isCorrect ? t.academyCorrect : t.academyIncorrect}:
                      </span>
                      {isCorrect
                        ? isRtl
                          ? q.feedbackCorrectAr
                          : q.feedbackCorrectEn
                        : isRtl
                        ? q.feedbackWrongAr
                        : q.feedbackWrongEn}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRetry(q.id)}
                      className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium border border-[#D8D5CC] bg-[#F4F3EF] hover:border-[#1A1B1E] text-[#1A1B1E]"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{t.academyRetryQuiz}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
