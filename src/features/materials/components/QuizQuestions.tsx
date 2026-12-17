import { useId } from "react";
import { letters, type Letter, type QuizGrade, type StudyQuiz } from "../schemas/quiz.schema";

export default function QuizQuestions({ quiz, answers, grade, locked, onAnswer }: {
  quiz: StudyQuiz;
  answers: Record<string, Letter>;
  grade: QuizGrade | null;
  locked: boolean;
  onAnswer: (key: string, letter: Letter) => void;
}) {
  const formId = useId();
  return <>
      {quiz.questions.map((question, index) => {
        const key = question.quizId + ":" + question.id;
        const selectedAnswer = answers[key];
        const review = grade?.details.find(detail => detail.question_id === key);
        return <fieldset key={key} dir="auto" disabled={locked} className="min-w-0 space-y-1.5 text-start">
          <legend dir="auto" className="mb-2 font-semibold">{index + 1}. {question.question}</legend>
          {letters.map(letter => {
            const selected = answers[key] === letter;
            const correct = review?.correct_answer === letter;
            const wrong = review && selected && !review.is_correct;
            const style = correct ? "border-success bg-success/10" : wrong ? "border-error bg-error/10" :
              selected ? "border-primary bg-soft-blue" : "border-border";
            return <label key={letter} className={`flex items-baseline gap-2 rounded-lg border px-3 py-2 ${style}`}>
              <input type="radio" name={formId + key} value={letter} checked={selected}
                onChange={() => onAnswer(key, letter)} className="accent-primary" />
              <span><bdi dir="ltr">{letter}.</bdi> <bdi>{question.options[letter]}</bdi>{correct && <strong> · Correct answer</strong>}{wrong && <strong> · Your answer was incorrect</strong>}</span>
            </label>;
          })}
          {grade && !selectedAnswer && <p className="text-xs text-text-secondary">Unanswered</p>}
          {review && <p dir="auto" className="pt-1 text-start text-xs text-text-secondary">{review.explanation}</p>}
        </fieldset>;
      })}
  </>;
}
