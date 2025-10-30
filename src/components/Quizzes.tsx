import { useState } from "react";
import { UserProfile } from "../App";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Brain, Trophy, CheckCircle2, XCircle, Play } from "lucide-react";
import { getChaptersForGradeAndSubject, getAllSubjectsForGrade } from "./data/chapterData";

interface QuizzesProps {
  userProfile: UserProfile;
}

interface Question {
  question: string;
  options: string[];
  correct: number;
}

export function Quizzes({ userProfile }: QuizzesProps) {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedChapter, setSelectedChapter] = useState("");
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [showResults, setShowResults] = useState(false);

  const subjects = getAllSubjectsForGrade(userProfile.grade);
  const chapters = selectedSubject ? getChaptersForGradeAndSubject(userProfile.grade, selectedSubject) : [];

  const generateQuestions = (): Question[] => {
    // Mock quiz questions
    return [
      {
        question: `What is the main concept covered in "${selectedChapter}"?`,
        options: [
          "Fundamental principles and definitions",
          "Advanced applications only",
          "Historical background only",
          "None of the above"
        ],
        correct: 0
      },
      {
        question: `Which formula/principle is most important in "${selectedChapter}"?`,
        options: [
          "Basic formula derived in the chapter",
          "Unrelated formula",
          "Complex derivation",
          "External reference"
        ],
        correct: 0
      },
      {
        question: `What is a common application of concepts from "${selectedChapter}"?`,
        options: [
          "Solving real-world problems",
          "No practical applications",
          "Only theoretical study",
          "Not applicable"
        ],
        correct: 0
      },
      {
        question: `Which topic requires the most practice in "${selectedChapter}"?`,
        options: [
          "Problem-solving and numerical questions",
          "Reading only",
          "Memorization only",
          "Nothing specific"
        ],
        correct: 0
      },
      {
        question: `What is the best way to master "${selectedChapter}"?`,
        options: [
          "Regular practice and solving questions",
          "Reading once is enough",
          "Watching videos only",
          "No preparation needed"
        ],
        correct: 0
      }
    ];
  };

  const questions = quizStarted ? generateQuestions() : [];

  const startQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestion(0);
    setAnswers(new Array(5).fill(null));
    setSelectedAnswer(null);
    setShowResults(false);
  };

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
  };

  const nextQuestion = () => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = selectedAnswer;
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(answers[currentQuestion + 1]);
    } else {
      setShowResults(true);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    answers.forEach((answer, index) => {
      if (answer === questions[index].correct) {
        correct++;
      }
    });
    return correct;
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setShowResults(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedAnswer(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 bg-white/90 backdrop-blur">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl text-[#001f3f] mb-2">Chapter-wise Quizzes</h2>
            <p className="text-gray-600">Test your knowledge and track your progress</p>
          </div>
          <Brain className="size-12 text-[#001f3f]/20" />
        </div>
      </Card>

      {!quizStarted && !showResults && (
        <>
          {/* Selection */}
          <Card className="p-6 bg-white/90 backdrop-blur">
            <h3 className="mb-4">Select Chapter for Quiz</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm text-gray-600 mb-2 block">Subject</label>
                <Select value={selectedSubject} onValueChange={(value) => {
                  setSelectedSubject(value);
                  setSelectedChapter("");
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px]">
                    {subjects.map(subject => (
                      <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-2 block">Chapter</label>
                <Select 
                  value={selectedChapter} 
                  onValueChange={setSelectedChapter}
                  disabled={!selectedSubject}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select chapter" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px]">
                    {chapters.map(chapter => (
                      <SelectItem key={chapter} value={chapter}>{chapter}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button 
                  onClick={startQuiz}
                  disabled={!selectedChapter}
                  className="w-full bg-[#001f3f] hover:bg-[#001f3f]/90"
                >
                  <Play className="size-4 mr-2" />
                  Start Quiz
                </Button>
              </div>
            </div>
          </Card>

          {/* Info */}
          <Card className="p-8 bg-white/90 backdrop-blur text-center">
            <Brain className="size-12 text-[#001f3f]/30 mx-auto mb-4" />
            <h3 className="text-lg mb-2">Ready to Test Your Knowledge?</h3>
            <p className="text-gray-600 mb-4">Each quiz contains 5 questions to test your understanding of the chapter</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto mt-6">
              <div className="text-center">
                <div className="text-2xl text-[#001f3f] mb-1">5</div>
                <div className="text-sm text-gray-600">Questions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-[#001f3f] mb-1">~5 min</div>
                <div className="text-sm text-gray-600">Duration</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-[#001f3f] mb-1">Pass: 60%</div>
                <div className="text-sm text-gray-600">Passing Score</div>
              </div>
            </div>
          </Card>
        </>
      )}

      {/* Quiz Questions */}
      {quizStarted && !showResults && questions.length > 0 && (
        <Card className="p-6 bg-white/90 backdrop-blur">
          {/* Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Question {currentQuestion + 1} of {questions.length}</span>
              <Badge>{selectedSubject}</Badge>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-[#001f3f] h-2 rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="mb-6">
            <h3 className="text-xl text-[#001f3f] mb-6">{questions[currentQuestion].question}</h3>
            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    selectedAnswer === index
                      ? 'border-[#001f3f] bg-[#001f3f]/10'
                      : 'border-gray-200 hover:border-[#001f3f]/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedAnswer === index
                        ? 'border-[#001f3f] bg-[#001f3f]'
                        : 'border-gray-300'
                    }`}>
                      {selectedAnswer === index && (
                        <CheckCircle2 className="size-4 text-white" />
                      )}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              onClick={() => {
                if (currentQuestion > 0) {
                  setCurrentQuestion(currentQuestion - 1);
                  setSelectedAnswer(answers[currentQuestion - 1]);
                }
              }}
              variant="outline"
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>
            <Button
              onClick={nextQuestion}
              className="bg-[#001f3f] hover:bg-[#001f3f]/90"
              disabled={selectedAnswer === null}
            >
              {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </Button>
          </div>
        </Card>
      )}

      {/* Results */}
      {showResults && (
        <>
          <Card className="p-8 bg-white/90 backdrop-blur text-center">
            <Trophy className="size-16 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-3xl text-[#001f3f] mb-2">Quiz Completed!</h2>
            <p className="text-gray-600 mb-6">Here are your results for {selectedChapter}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-8">
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Score</p>
                <p className="text-4xl text-[#001f3f]">{calculateScore()}/{questions.length}</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Percentage</p>
                <p className="text-4xl text-[#001f3f]">{((calculateScore() / questions.length) * 100).toFixed(0)}%</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Result</p>
                <p className="text-4xl">{calculateScore() >= 3 ? '✓' : '✗'}</p>
                <p className="text-sm mt-1">{calculateScore() >= 3 ? 'Passed' : 'Need Practice'}</p>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Button onClick={resetQuiz} variant="outline">
                Choose Another Chapter
              </Button>
              <Button onClick={startQuiz} className="bg-[#001f3f] hover:bg-[#001f3f]/90">
                Retake Quiz
              </Button>
            </div>
          </Card>

          {/* Answer Review */}
          <Card className="p-6 bg-white/90 backdrop-blur">
            <h3 className="mb-4">Answer Review</h3>
            <div className="space-y-4">
              {questions.map((q, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`p-2 rounded-full ${answers[index] === q.correct ? 'bg-green-100' : 'bg-red-100'}`}>
                      {answers[index] === q.correct ? (
                        <CheckCircle2 className="size-5 text-green-600" />
                      ) : (
                        <XCircle className="size-5 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900 mb-2"><strong>Q{index + 1}:</strong> {q.question}</p>
                      <p className="text-sm text-gray-600 mb-1">
                        <strong>Your answer:</strong> {answers[index] !== null ? q.options[answers[index]] : 'Not answered'}
                      </p>
                      {answers[index] !== q.correct && (
                        <p className="text-sm text-green-600">
                          <strong>Correct answer:</strong> {q.options[q.correct]}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
