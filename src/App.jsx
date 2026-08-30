import { useState } from "react";
import questions from "./questions";

function App() {
const [quizStarted, setQuizStarted] = useState(false);
const [quizMode, setQuizMode] = useState("");
const [selectedChapter, setSelectedChapter] = useState("");

const [quizQuestions, setQuizQuestions] = useState([]);
const [currentQuestion, setCurrentQuestion] = useState(0);

// Stores the selected answer for every question
const [userAnswers, setUserAnswers] = useState({});

// Stores which questions have already been submitted
const [submittedQuestions, setSubmittedQuestions] = useState({});

const [showHint, setShowHint] = useState(false);
const [finished, setFinished] = useState(false);

// Wrong answer revision
const [wrongQuestions, setWrongQuestions] = useState([]);
const [wrongIndex, setWrongIndex] = useState(0);
const [revisionFinished, setRevisionFinished] = useState(false);

// Get unique chapters
const chapters = [
...new Set(
questions
.map((question) => question.chapter)
.filter(Boolean)
),
];

const question = quizQuestions[currentQuestion];

// Calculate score from stored answers
const calculateScore = () => {
return quizQuestions.reduce((total, currentQuestion) => {
if (
submittedQuestions[quizQuestions.indexOf(currentQuestion)] &&
userAnswers[quizQuestions.indexOf(currentQuestion)] ===
currentQuestion.answer
) {
return total + 1;
}


  return total;
}, 0);


};

const score = calculateScore();

// -----------------------------
// START ALL QUESTIONS
// -----------------------------
const startAllQuestions = () => {
setQuizMode("all");
setQuizQuestions([...questions]);
resetQuizState();
setQuizStarted(true);
};

// -----------------------------
// START CHAPTER QUIZ
// -----------------------------
const startChapterQuiz = () => {
if (!selectedChapter) return;


const chapterQuestions = questions.filter(
  (item) => item.chapter === selectedChapter
);

setQuizMode("chapter");
setQuizQuestions(chapterQuestions);
resetQuizState();
setQuizStarted(true);


};

// -----------------------------
// START RANDOM QUIZ
// -----------------------------
const startRandomQuiz = () => {
const shuffled = [...questions].sort(
() => Math.random() - 0.5
);


setQuizMode("random");
setQuizQuestions(shuffled);
resetQuizState();
setQuizStarted(true);


};

// -----------------------------
// RESET QUIZ
// -----------------------------
const resetQuizState = () => {
setCurrentQuestion(0);
setUserAnswers({});
setSubmittedQuestions({});
setShowHint(false);
setFinished(false);
setWrongQuestions([]);
setWrongIndex(0);
setRevisionFinished(false);
};

// -----------------------------
// SELECT ANSWER
// -----------------------------
const handleSelectAnswer = (option) => {
if (!question) return;


setUserAnswers((previousAnswers) => ({
  ...previousAnswers,
  [currentQuestion]: option,
}));


};

// -----------------------------
// SUBMIT ANSWER
// -----------------------------
const handleSubmit = () => {
if (!userAnswers[currentQuestion]) return;


setSubmittedQuestions((previousSubmitted) => ({
  ...previousSubmitted,
  [currentQuestion]: true,
}));


};

// -----------------------------
// NEXT QUESTION
// -----------------------------
const handleNext = () => {
if (currentQuestion < quizQuestions.length - 1) {
setCurrentQuestion(
(previousQuestion) => previousQuestion + 1
);


  setShowHint(false);
} else {
  finishQuiz();
}


};

// -----------------------------
// PREVIOUS QUESTION
// -----------------------------
const handlePrevious = () => {
if (currentQuestion > 0) {
setCurrentQuestion(
(previousQuestion) => previousQuestion - 1
);


  setShowHint(false);
}


};

// -----------------------------
// FINISH QUIZ
// -----------------------------
const finishQuiz = () => {
const wrong = quizQuestions.filter((item, index) => {
return (
submittedQuestions[index] &&
userAnswers[index] !== item.answer
);
});


setWrongQuestions(wrong);
setWrongIndex(0);
setFinished(true);


};

// -----------------------------
// RESTART
// -----------------------------
const handleRestart = () => {
setQuizStarted(false);
setQuizMode("");
setSelectedChapter("");
resetQuizState();
};


const handleHome = () => {
  setQuizStarted(false);
  setQuizMode("");
  setSelectedChapter("");
  resetQuizState();
};
// -----------------------------
// START WRONG ANSWER REVISION
// -----------------------------
const startWrongRevision = () => {
if (wrongQuestions.length === 0) return;


setRevisionFinished(false);
setWrongIndex(0);


};

// -----------------------------
// NEXT WRONG QUESTION
// -----------------------------
const handleNextWrong = () => {
if (wrongIndex < wrongQuestions.length - 1) {
setWrongIndex(
(previousIndex) => previousIndex + 1
);
} else {
setRevisionFinished(true);
}
};

// ============================================================
// HOME SCREEN
// ============================================================

if (!quizStarted) {
return ( <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">


    <div className="w-full max-w-3xl">

      <div className="text-center mb-8">

        <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
          Labour & Social Security
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
          Code on Social Security, 2020
        </h1>

        <p className="text-slate-500 mt-2">
          Revision & Memorization Quiz
        </p>

      </div>

      <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">

        <h2 className="text-2xl font-bold text-slate-800">
          Choose Quiz Type
        </h2>

        <p className="text-slate-500 mt-2 mb-6">
          You have {questions.length} questions available.
        </p>

        {/* ALL QUESTIONS */}

        <button
          onClick={startAllQuestions}
          className="w-full text-left border-2 border-slate-200 hover:border-blue-500 hover:bg-blue-50 rounded-2xl p-5 mb-4 transition"
        >
          <h3 className="text-lg font-bold text-slate-800">
            📚 Review All {questions.length} Questions
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            Practice the complete question bank in order.
          </p>
        </button>

        {/* RANDOM QUIZ */}

        <button
          onClick={startRandomQuiz}
          className="w-full text-left border-2 border-slate-200 hover:border-purple-500 hover:bg-purple-50 rounded-2xl p-5 mb-4 transition"
        >
          <h3 className="text-lg font-bold text-slate-800">
            🎲 Random Quiz
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            Attempt all questions in a random order.
          </p>
        </button>

        {/* CHAPTER QUIZ */}

        <div className="border-2 border-slate-200 rounded-2xl p-5">

          <h3 className="text-lg font-bold text-slate-800">
            📖 Chapter-wise Quiz
          </h3>

          <p className="text-sm text-slate-500 mt-1 mb-4">
            Select a chapter and practice only those questions.
          </p>

          <select
            value={selectedChapter}
            onChange={(event) =>
              setSelectedChapter(event.target.value)
            }
            className="w-full border-2 border-slate-200 rounded-xl p-3 mb-3 focus:outline-none focus:border-blue-500"
          >
            <option value="">
              Select Chapter
            </option>

            {chapters.map((chapter) => (
              <option key={chapter} value={chapter}>
                {chapter}
              </option>
            ))}
          </select>

          <button
            onClick={startChapterQuiz}
            disabled={!selectedChapter}
            className={`w-full py-3 rounded-xl font-bold ${
              selectedChapter
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
            }`}
          >
            Start Chapter Quiz
          </button>

        </div>

      </div>
    </div>
  </div>
);


}

// ============================================================
// FINAL RESULT SCREEN
// ============================================================

if (finished && !revisionFinished) {


const percentage =
  quizQuestions.length > 0
    ? Math.round(
        (score / quizQuestions.length) * 100
      )
    : 0;

return (
  <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

    <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl p-8">

      <div className="text-center">

        <div className="text-6xl mb-4">
          🎉
        </div>

        <h1 className="text-3xl font-bold text-slate-800">
          Quiz Completed!
        </h1>

        <p className="text-slate-500 mt-2">
          Code on Social Security, 2020
        </p>

      </div>

      <div className="text-center mt-8">

        <p className="text-sm uppercase text-slate-500">
          Final Score
        </p>

        <div className="text-6xl font-bold text-blue-600 mt-2">
          {score}/{quizQuestions.length}
        </div>

        <p className="text-2xl font-bold text-slate-700 mt-2">
          {percentage}%
        </p>

      </div>

      <div className="grid grid-cols-2 gap-4 mt-8">

        <div className="bg-green-50 border border-green-200 rounded-2xl p-5 text-center">

          <p className="text-green-600 font-semibold">
            Correct
          </p>

          <p className="text-3xl font-bold text-green-700">
            {score}
          </p>

        </div>

        <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-center">

          <p className="text-red-600 font-semibold">
            Wrong
          </p>

          <p className="text-3xl font-bold text-red-700">
            {quizQuestions.length - score}
          </p>

        </div>

      </div>

      {/* WRONG ANSWER REVISION */}

      {wrongQuestions.length > 0 && (

        <button
          onClick={startWrongRevision}
          className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-bold"
        >
          🔁 Revise Wrong Answers ({wrongQuestions.length})
        </button>

      )}

      <button
        onClick={handleRestart}
        className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold"
      >
        🏠 Back to Quiz Menu
      </button>

    </div>
  </div>
);


}

// ============================================================
// WRONG ANSWER REVISION
// ============================================================

if (finished && !revisionFinished && wrongQuestions.length > 0) {
return null;
}

if (revisionFinished) {


return (
  <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

    <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl p-8 text-center">

      <div className="text-6xl mb-4">
        🎯
      </div>

      <h1 className="text-3xl font-bold text-slate-800">
        Revision Completed!
      </h1>

      <p className="text-slate-500 mt-3">
        You reviewed all your wrong answers.
      </p>

      <button
        onClick={handleRestart}
        className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold"
      >
        🏠 Back to Quiz Menu
      </button>

    </div>

  </div>
);


}

// ============================================================
// WRONG ANSWER REVISION SCREEN
// ============================================================

if (
finished &&
wrongQuestions.length > 0 &&
!revisionFinished
) {


const revisionQuestion =
  wrongQuestions[wrongIndex];

return (
  <div className="min-h-screen bg-slate-100 py-8 px-4">

    <div className="max-w-3xl mx-auto">
    <div className="flex justify-end mb-4">
  <button
    onClick={handleHome}
    className="px-4 py-2 bg-white hover:bg-slate-200 text-slate-700 rounded-xl font-semibold shadow"
  >
    🏠 Home
  </button>
</div>
      <div className="text-center mb-8">

        <div className="inline-block bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
          Wrong Answer Revision
        </div>

        <h1 className="text-3xl font-bold text-slate-800">
          Revise Your Mistakes
        </h1>

        <p className="text-slate-500 mt-2">
          Question {wrongIndex + 1} of {wrongQuestions.length}
        </p>

      </div>

      <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">

        <div className="flex flex-wrap gap-2 mb-5">

          <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
            Section {revisionQuestion.section}
          </span>

          <span className="text-xs font-semibold bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
            {revisionQuestion.chapter}
          </span>

        </div>

        <h2 className="text-xl md:text-2xl font-bold text-slate-800 leading-relaxed">
          {revisionQuestion.question}
        </h2>

        <div className="mt-6 bg-red-50 border border-red-200 rounded-2xl p-5">

          <p className="text-red-600 font-semibold">
            Your Answer
          </p>

          <p className="text-red-700 font-bold mt-1">
            {userAnswers[
              quizQuestions.indexOf(revisionQuestion)
            ]}
          </p>

        </div>

        <div className="mt-4 bg-green-50 border border-green-200 rounded-2xl p-5">

          <p className="text-green-600 font-semibold">
            Correct Answer
          </p>

          <p className="text-green-700 font-bold mt-1">
            {revisionQuestion.answer}
          </p>

        </div>

        {revisionQuestion.explanation && (

          <div className="mt-4 bg-blue-50 border border-blue-200 rounded-2xl p-5">

            <h3 className="font-bold text-blue-700">
              💡 Explanation
            </h3>

            <p className="text-slate-700 mt-2">
              {revisionQuestion.explanation}
            </p>

          </div>

        )}

        <button
          onClick={handleNextWrong}
          className="w-full mt-8 bg-slate-800 hover:bg-slate-900 text-white py-3.5 rounded-xl font-bold"
        >
          {wrongIndex === wrongQuestions.length - 1
            ? "Finish Revision 🎯"
            : "Next Wrong Answer →"}
        </button>

      </div>
    </div>
  </div>
);


}

// ============================================================
// QUIZ SCREEN
// ============================================================

const selectedAnswer =
userAnswers[currentQuestion] || "";

const isSubmitted =
submittedQuestions[currentQuestion] || false;

const progress =
((currentQuestion + 1) /
quizQuestions.length) *
100;

// ============================================================
// OPTION CLASS
// ============================================================

const getOptionClass = (option) => {


if (!isSubmitted) {

  if (selectedAnswer === option) {
    return "border-blue-500 bg-blue-50 text-blue-700";
  }

  return "border-slate-200 hover:border-blue-400 hover:bg-blue-50";
}

if (option === question.answer) {
  return "border-green-500 bg-green-50 text-green-700";
}

if (
  option === selectedAnswer &&
  option !== question.answer
) {
  return "border-red-500 bg-red-50 text-red-700";
}

return "border-slate-200 bg-slate-50 text-slate-500";

};

// ============================================================
// QUIZ SCREEN
// ============================================================

return ( <div className="min-h-screen bg-slate-100 py-8 px-4">


  <div className="max-w-3xl mx-auto">
<div className="flex justify-end mb-4">
  <button
    onClick={handleHome}
    className="px-4 py-2 bg-white hover:bg-slate-200 text-slate-700 rounded-xl font-semibold shadow"
  >
    🏠 Home
  </button>
</div>
    {/* HEADER */}

    <div className="text-center mb-8">

      <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
        Labour & Social Security
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
        Code on Social Security, 2020
      </h1>

      <p className="text-slate-500 mt-2">
        {quizMode === "random"
          ? "Random Quiz"
          : quizMode === "chapter"
          ? `Chapter: ${selectedChapter}`
          : `Review All ${questions.length} Questions`}
      </p>

    </div>

    {/* CARD */}

    <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">

      {/* QUESTION HEADER */}

      <div className="flex justify-between items-center mb-4">

        <span className="text-sm font-semibold text-blue-600">
          Question {currentQuestion + 1} of{" "}
          {quizQuestions.length}
        </span>

        <span className="text-sm font-semibold text-slate-500">
          Score: {score}
        </span>

      </div>

      {/* PROGRESS */}

      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">

        <div
          className="h-full bg-blue-600 rounded-full transition-all"
          style={{ width: `${progress}%` }}
        />

      </div>

      {/* CHAPTER / SECTION */}

      <div className="mt-8">

        <div className="flex flex-wrap gap-2 mb-4">

          <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
            Section {question.section}
          </span>

          <span className="text-xs font-semibold bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
            {question.chapter}
          </span>

        </div>

        <h2 className="text-xl md:text-2xl font-bold text-slate-800 leading-relaxed">
          {question.question}
        </h2>

      </div>

      {/* HINT */}

      {question.hint && (

        <div className="mt-5">

          {!showHint ? (

            <button
              onClick={() => setShowHint(true)}
              className="text-sm font-semibold text-amber-600 hover:text-amber-700"
            >
              💡 Show Hint
            </button>

          ) : (

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">

              <p className="text-sm font-semibold text-amber-700">
                💡 Hint
              </p>

              <p className="text-sm text-amber-800 mt-1">
                {question.hint}
              </p>

            </div>

          )}

        </div>
      )}

      {/* OPTIONS */}

      <div className="mt-6 space-y-3">

        {question.options.map((option, index) => (

          <button
            key={option}
            disabled={isSubmitted}
            onClick={() =>
              handleSelectAnswer(option)
            }
            className={`w-full text-left p-4 border-2 rounded-xl font-medium transition ${getOptionClass(
              option
            )}`}
          >

            <div className="flex items-center gap-3">

              <div
                className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold ${
                  selectedAnswer === option
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {String.fromCharCode(65 + index)}
              </div>

              <span>
                {option}
              </span>

            </div>

          </button>

        ))}

      </div>

      {/* FEEDBACK */}

      {isSubmitted && (

        <div className="mt-6">

          {selectedAnswer === question.answer ? (

            <div className="bg-green-50 border border-green-200 rounded-2xl p-5">

              <h3 className="text-xl font-bold text-green-700">
                ✅ Correct!
              </h3>

              <p className="text-green-700 mt-2">
                Great job! You selected the correct answer.
              </p>

            </div>

          ) : (

            <div className="bg-red-50 border border-red-200 rounded-2xl p-5">

              <h3 className="text-xl font-bold text-red-700">
                ❌ Wrong Answer
              </h3>

              <p className="text-red-700 mt-2">
                Your answer:
                <strong className="ml-1">
                  {selectedAnswer}
                </strong>
              </p>

              <p className="text-red-700 mt-1">
                Correct answer:
                <strong className="ml-1">
                  {question.answer}
                </strong>
              </p>

            </div>

          )}

          {question.explanation && (

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mt-4">

              <h3 className="font-bold text-blue-700">
                💡 Explanation
              </h3>

              <p className="text-slate-700 mt-2">
                {question.explanation}
              </p>

            </div>

          )}

        </div>
      )}

      {/* NAVIGATION */}

      <div className="mt-8 grid grid-cols-2 gap-3">

        {/* PREVIOUS */}

        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className={`py-3.5 rounded-xl font-bold ${
            currentQuestion === 0
              ? "bg-slate-100 text-slate-300 cursor-not-allowed"
              : "bg-slate-200 hover:bg-slate-300 text-slate-700"
          }`}
        >
          ← Previous Question
        </button>

        {/* SUBMIT / NEXT */}

        {!isSubmitted ? (

          <button
            onClick={handleSubmit}
            disabled={!selectedAnswer}
            className={`py-3.5 rounded-xl font-bold ${
              selectedAnswer
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
            }`}
          >
            Submit Answer
          </button>

        ) : (

          <button
            onClick={handleNext}
            className="bg-slate-800 hover:bg-slate-900 text-white py-3.5 rounded-xl font-bold"
          >
            {currentQuestion === quizQuestions.length - 1
              ? "Finish Quiz 🎉"
              : "Next Question →"}
          </button>

        )}

      </div>

    </div>
  </div>
</div>


);
}

export default App;
