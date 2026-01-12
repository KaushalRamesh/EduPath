import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle, Brain, ArrowLeft } from 'lucide-react';
import { StreamExplorer } from './StreamExplorer';
import { supabase, type AptitudeQuestion as SupabaseQuestion } from '../lib/supabase';
import { useToast } from '../hooks/use-toast';

interface AptitudeQuizProps {
  selectedClassLevel: '10th' | '12th' | null;
  selectedStream: string | null;
  onBack?: () => void;
  onStreamChange?: (stream: string) => void;
}

interface Question {
  question: string;
  options: string[];
  streamMap: string[];
}

export const AptitudeQuiz: React.FC<AptitudeQuizProps> = ({ selectedClassLevel, selectedStream, onBack, onStreamChange }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [recommendedStream, setRecommendedStream] = useState('');
  const [showStreamExplorer, setShowStreamExplorer] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedClass, setSelectedClass] = useState<'10th' | '12th' | null>(selectedClassLevel);
  const [currentStream, setCurrentStream] = useState<string | null>(selectedStream);
  const [showStreamSelection, setShowStreamSelection] = useState(false);
  const { toast } = useToast();

  // Fetch questions from Supabase
  useEffect(() => {
    if (selectedClass === '10th') {
      fetchQuestions(selectedClass);
    } else if (selectedClass === '12th') {
      if (!currentStream) {
        setShowStreamSelection(true);
        setLoading(false);
      } else {
        fetchQuestions(selectedClass);
      }
    } else {
      setLoading(false);
    }
  }, [selectedClass, currentStream]);

  const fetchQuestions = async (classLevel: '10th' | '12th') => {
    try {
      let query = supabase
        .from('aptitude_questions')
        .select('*')
        .eq('class_level', classLevel)
        .order('order_index', { ascending: true });

      // For 12th class, filter by stream
      if (classLevel === '12th' && currentStream) {
        query = query.eq('stream', currentStream);
      } else if (classLevel === '10th') {
        query = query.eq('stream', 'All');
      }

      const { data, error } = await query;

      if (error) throw error;

      if (data && data.length > 0) {
        const mappedQuestions: Question[] = data.map(q => ({
          question: q.question,
          options: q.options,
          streamMap: q.stream_map
        }));
        setQuestions(mappedQuestions);
      } else {
        // Fallback to static questions
        setQuestions(classLevel === '10th' ? defaultQuestions10th : defaultQuestions12th);
      }
    } catch (error: any) {
      console.error('Error fetching questions:', error);
      // Fallback to static questions on error
      setQuestions(classLevel === '10th' ? defaultQuestions10th : defaultQuestions12th);
      toast({
        title: 'Using default questions',
        description: 'Could not load custom questions',
      });
    } finally {
      setLoading(false);
    }
  };

  // Default questions as fallback
  const defaultQuestions10th: Question[] = [
    {
      question: "Which of these activities excites you the most?",
      options: [
        "Solving mathematical problems and puzzles",
        "Managing money, budgets, or business ideas",
        "Reading books, writing stories, or learning languages",
        "Creating art, music, or designing things"
      ],
      streamMap: ['Science', 'Commerce', 'Arts', 'Arts']
    },
    {
      question: "What are you naturally good at?",
      options: [
        "Understanding how things work (machines, experiments)",
        "Planning and organizing events or activities",
        "Communicating and expressing ideas creatively",
        "Analyzing data and solving logical problems"
      ],
      streamMap: ['Science', 'Commerce', 'Arts', 'Science']
    },
    {
      question: "Which subject interests you the most?",
      options: [
        "Mathematics and Science (Physics, Chemistry, Biology)",
        "Economics and Business Studies",
        "History, Geography, and Languages",
        "Computer Science and Technology"
      ],
      streamMap: ['Science', 'Commerce', 'Arts', 'Science']
    },
    {
      question: "What kind of career appeals to you?",
      options: [
        "Engineer, Doctor, Scientist, or IT Professional",
        "Businessman, Banker, Accountant, or Entrepreneur",
        "Teacher, Lawyer, Journalist, or Social Worker",
        "Designer, Artist, Writer, or Psychologist"
      ],
      streamMap: ['Science', 'Commerce', 'Arts', 'Arts']
    },
    {
      question: "How do you prefer to learn new things?",
      options: [
        "Through experiments, practicals, and hands-on work",
        "Through case studies, real-world examples, and data",
        "Through reading, discussions, and presentations",
        "Through visual aids, creativity, and self-expression"
      ],
      streamMap: ['Science', 'Commerce', 'Arts', 'Arts']
    },
    {
      question: "What type of problems do you enjoy solving?",
      options: [
        "Technical and scientific challenges",
        "Business and financial problems",
        "Social and philosophical questions",
        "Creative and design challenges"
      ],
      streamMap: ['Science', 'Commerce', 'Arts', 'Arts']
    },
    {
      question: "Which extracurricular activity would you choose?",
      options: [
        "Science club, Robotics, or Coding",
        "Business club, Stock market simulation, or Entrepreneurship",
        "Debate club, Drama, or Literature",
        "Art club, Music, or Photography"
      ],
      streamMap: ['Science', 'Commerce', 'Arts', 'Arts']
    },
    {
      question: "What's your ideal work environment in the future?",
      options: [
        "Laboratory, Hospital, or Tech company",
        "Corporate office, Bank, or Own business",
        "School, Court, Media house, or NGO",
        "Studio, Gallery, or Creative agency"
      ],
      streamMap: ['Science', 'Commerce', 'Arts', 'Arts']
    }
  ];

  const questions12th = [
    {
      question: "What kind of activities do you enjoy most?",
      options: [
        "Solving mathematical problems and puzzles",
        "Reading and writing stories",
        "Building or fixing things",
        "Helping and interacting with people"
      ]
    },
    {
      question: "Which subject interests you the most?",
      options: [
        "Mathematics and Science",
        "Literature and Languages",
        "Arts and Design",
        "Business and Economics"
      ]
    },
    {
      question: "What's your ideal work environment?",
      options: [
        "Laboratory or technical workspace",
        "Office with creative freedom",
        "Outdoor or hands-on setting",
        "Collaborative team environment"
      ]
    }
  ];

  // Define defaultQuestions12th similar to above (keeping for backwards compatibility)
  const defaultQuestions12th: Question[] = defaultQuestions10th; // You can add specific 12th questions here

  const calculateRecommendation = () => {
    const careerCounts: { [key: string]: number } = {};

    answers.forEach((answerIndex, questionIndex) => {
      const career = questions[questionIndex].streamMap[answerIndex];
      careerCounts[career] = (careerCounts[career] || 0) + 1;
    });

    const recommended = Object.entries(careerCounts).reduce((a, b) => a[1] > b[1] ? a : b)[0];
    setRecommendedStream(recommended);
  };

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers, answerIndex];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateRecommendation();
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
    setRecommendedStream('');
  };

  // Show stream selection screen for 12th students
  if (selectedClass === '12th' && showStreamSelection && !currentStream) {
    return (
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {onBack && (
              <button
                onClick={onBack}
                className="flex items-center space-x-2 text-edu-blue hover:text-edu-blue-dark mb-6 font-medium transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Home</span>
              </button>
            )}
            <div className="text-center mb-12 animate-fade-in">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-edu-blue/10 p-4 rounded-2xl">
                  <Brain className="w-12 h-12 text-edu-blue" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Career Path Assessment
              </h2>
              <p className="text-muted-foreground text-lg">
                First, tell us which stream you're currently in
              </p>
            </div>

            <div className="card-elevated p-8 space-y-6">
              <div className="text-center">
                <p className="text-foreground font-medium mb-6">
                  Select your current stream in 12th standard:
                </p>
                <div className="grid grid-cols-3 gap-4">
                  <button
                    onClick={() => {
                      setCurrentStream('Science');
                      setShowStreamSelection(false);
                    }}
                    className="py-4 px-6 rounded-xl border-2 border-edu-blue bg-edu-blue/5 hover:bg-edu-blue/10 text-edu-blue font-semibold transition-all"
                  >
                    <div className="text-xl font-bold mb-1">Science</div>
                    <div className="text-xs">PCM/PCB</div>
                  </button>
                  <button
                    onClick={() => {
                      setCurrentStream('Commerce');
                      setShowStreamSelection(false);
                    }}
                    className="py-4 px-6 rounded-xl border-2 border-edu-green bg-edu-green/5 hover:bg-edu-green/10 text-edu-green font-semibold transition-all"
                  >
                    <div className="text-xl font-bold mb-1">Commerce</div>
                    <div className="text-xs">Business</div>
                  </button>
                  <button
                    onClick={() => {
                      setCurrentStream('Arts');
                      setShowStreamSelection(false);
                    }}
                    className="py-4 px-6 rounded-xl border-2 border-edu-purple bg-edu-purple/5 hover:bg-edu-purple/10 text-edu-purple font-semibold transition-all"
                  >
                    <div className="text-xl font-bold mb-1">Arts</div>
                    <div className="text-xs">Humanities</div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Show class selection screen when no class is selected
  if (!selectedClass) {
    return (
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {onBack && (
              <button
                onClick={onBack}
                className="flex items-center space-x-2 text-edu-blue hover:text-edu-blue-dark mb-6 font-medium transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Home</span>
              </button>
            )}
            <div className="text-center mb-12 animate-fade-in">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-edu-blue/10 p-4 rounded-2xl">
                  <Brain className="w-12 h-12 text-edu-blue" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Aptitude Assessment
              </h2>
              <p className="text-muted-foreground text-lg">
                Discover your ideal stream based on your interests and strengths
              </p>
            </div>

            <div className="card-elevated p-8 space-y-6">
              <div className="text-center">
                <p className="text-foreground font-medium mb-6">
                  Which class are you in?
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setSelectedClass('10th')}
                    className="py-4 px-6 rounded-xl border-2 border-edu-blue bg-edu-blue/5 hover:bg-edu-blue/10 text-edu-blue font-semibold transition-all"
                  >
                    <div className="text-2xl font-bold mb-2">10th</div>
                    <div className="text-sm">Currently in 10th</div>
                  </button>
                  <button
                    onClick={() => setSelectedClass('12th')}
                    className="py-4 px-6 rounded-xl border-2 border-edu-purple bg-edu-purple/5 hover:bg-edu-purple/10 text-edu-purple font-semibold transition-all"
                  >
                    <div className="text-2xl font-bold mb-2">12th</div>
                    <div className="text-sm">Currently in 12th</div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (showResults) {
    return (
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {onBack && (
              <button
                onClick={onBack}
                className="flex items-center space-x-2 text-edu-blue hover:text-edu-blue-dark mb-6 font-medium transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Home</span>
              </button>
            )}

            <div className="card-elevated p-8 animate-fade-in">
              <div className="text-center mb-8">
                <CheckCircle className="w-20 h-20 text-edu-green mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-foreground mb-4">Assessment Complete!</h2>
                {selectedClassLevel === '10th' ? (
                  <>
                    <div className="bg-gradient-primary text-primary-foreground rounded-xl p-6 mb-6">
                      <h3 className="text-2xl font-bold mb-2">Recommended Stream</h3>
                      <p className="text-4xl font-bold mb-2">{recommendedStream}</p>
                      <p className="opacity-90">This stream aligns best with your interests and strengths</p>
                    </div>
                    <p className="text-muted-foreground mb-6">
                      Based on your responses, {recommendedStream} stream is the most suitable choice for you after 10th class.
                    </p>
                  </>
                ) : (
                  <>
                    <div className="bg-gradient-primary text-primary-foreground rounded-xl p-6 mb-6">
                      <h3 className="text-2xl font-bold mb-2">Recommended Career Path</h3>
                      <p className="text-4xl font-bold mb-2">{recommendedStream}</p>
                      <p className="opacity-90">Based on your {currentStream} stream aptitude</p>
                    </div>
                    <p className="text-muted-foreground mb-6">
                      Based on your responses, {recommendedStream} is the most suitable career path for you.
                    </p>
                  </>
                )}
              </div>

              {selectedClassLevel === '10th' ? (
                <div className="space-y-4 mb-8">
                  <div className="p-6 bg-edu-blue-light rounded-lg border-2 border-edu-blue/30">
                    <h3 className="font-bold text-foreground text-xl mb-2">Why {recommendedStream}?</h3>
                    {recommendedStream === 'Science' && (
                      <ul className="text-foreground/80 space-y-2 text-left">
                        <li className="flex items-start space-x-2">
                          <span className="text-edu-blue mt-1">✓</span>
                          <span>Strong analytical and problem-solving abilities</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-edu-blue mt-1">✓</span>
                          <span>Interest in how things work and scientific exploration</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-edu-blue mt-1">✓</span>
                          <span>Opens doors to Engineering, Medical, Research careers</span>
                        </li>
                      </ul>
                    )}
                    {recommendedStream === 'Commerce' && (
                      <ul className="text-foreground/80 space-y-2 text-left">
                        <li className="flex items-start space-x-2">
                          <span className="text-edu-green mt-1">✓</span>
                          <span>Strong business acumen and financial understanding</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-edu-green mt-1">✓</span>
                          <span>Interest in economics, trade, and entrepreneurship</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-edu-green mt-1">✓</span>
                          <span>Path to CA, Banking, Business Management careers</span>
                        </li>
                      </ul>
                    )}
                    {recommendedStream === 'Arts' && (
                      <ul className="text-foreground/80 space-y-2 text-left">
                        <li className="flex items-start space-x-2">
                          <span className="text-edu-purple mt-1">✓</span>
                          <span>Creative thinking and excellent communication skills</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-edu-purple mt-1">✓</span>
                          <span>Interest in humanities, social sciences, and creativity</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-edu-purple mt-1">✓</span>
                          <span>Leads to Law, Psychology, Journalism, Design careers</span>
                        </li>
                      </ul>
                    )}
                    {recommendedStream === 'Vocational' && (
                      <ul className="text-foreground/80 space-y-2 text-left">
                        <li className="flex items-start space-x-2">
                          <span className="text-edu-orange mt-1">✓</span>
                          <span>Practical, hands-on learning approach</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-edu-orange mt-1">✓</span>
                          <span>Interest in developing job-ready skills</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-edu-orange mt-1">✓</span>
                          <span>Path to skilled trades, hospitality, technical careers</span>
                        </li>
                      </ul>
                    )}
                  </div>

                  <div className="p-4 bg-edu-yellow-light rounded-lg border border-edu-yellow/30">
                    <h4 className="font-semibold text-foreground mb-2">Next Steps:</h4>
                    <ol className="text-foreground/80 space-y-1 text-left list-decimal list-inside">
                      <li>Research colleges offering {recommendedStream} stream</li>
                      <li>Explore entrance exams and preparation requirements</li>
                      <li>Visit our college directory for more information</li>
                    </ol>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 mb-8">
                  <div className="p-6 bg-edu-blue-light rounded-lg border-2 border-edu-blue/30">
                    <h3 className="font-bold text-foreground text-xl mb-2">About {recommendedStream}</h3>
                    <p className="text-foreground/80 mb-4">
                      This career path aligns with your strengths, interests, and aptitude as a {currentStream} stream student.
                    </p>
                    <div className="p-4 bg-white/50 rounded-lg">
                      <h4 className="font-semibold text-foreground mb-2">Next Steps:</h4>
                      <ol className="text-foreground/80 space-y-1 text-left list-decimal list-inside text-sm">
                        <li>Research entrance exams for {recommendedStream}</li>
                        <li>Explore top colleges and universities</li>
                        <li>Connect with professionals in this field</li>
                      </ol>
                    </div>
                  </div>
                </div>
              )}

              {selectedClassLevel === '10th' && (
                <div className="bg-secondary border-2 border-border rounded-xl p-6 mb-6">
                  <h4 className="font-bold text-foreground mb-3 text-lg">What would you like to do next?</h4>
                  <div className="space-y-3">
                    <button
                      onClick={() => window.dispatchEvent(new CustomEvent('navigateToColleges'))}
                      className="w-full btn-primary text-left flex items-center justify-between"
                    >
                      <span>Continue with {recommendedStream} Stream</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setShowStreamExplorer(true)}
                      className="w-full btn-secondary text-left flex items-center justify-between"
                    >
                      <span>Explore Other Stream Options</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                    <button
                      onClick={handleRestart}
                      className="w-full btn-ghost text-left flex items-center justify-between"
                    >
                      <span>Retake Assessment</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}

              {selectedClassLevel !== '10th' && (
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => window.dispatchEvent(new CustomEvent('navigateToColleges'))}
                    className="flex-1 btn-primary"
                  >
                    Explore Colleges & Programs
                  </button>
                  <button
                    onClick={handleRestart}
                    className="flex-1 btn-secondary"
                  >
                    Retake Quiz
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <StreamExplorer
          isOpen={showStreamExplorer}
          onClose={() => setShowStreamExplorer(false)}
          onSelectStream={(stream) => {
            setRecommendedStream(stream);
            if (onStreamChange) {
              onStreamChange(stream);
            }
          }}
          currentStream={recommendedStream}
        />
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-edu-blue hover:text-edu-blue-dark mb-6 font-medium transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
          )}

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading questions...</p>
            </div>
          ) : questions.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-red-500 font-semibold">No questions available. Please try again.</p>
            </div>
          ) : (
            <>
              <div className="mb-8 text-center animate-fade-in">
                <Brain className="w-12 h-12 text-edu-blue mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-foreground mb-2">
                  {selectedClassLevel === '10th' ? 'Stream Selection Assessment' : 'Aptitude Assessment'}
                </h2>
                <p className="text-muted-foreground">
                  Question {currentQuestion + 1} of {questions.length}
                </p>
                {selectedClassLevel === '10th' && (
                  <p className="text-sm text-edu-blue mt-2">
                    This assessment will help you choose the right stream for 11th-12th
                  </p>
                )}
              </div>

              <div className="card-elevated p-8 animate-fade-in">
                <h3 className="text-xl font-bold text-foreground mb-6">{questions[currentQuestion].question}</h3>
                <div className="space-y-4">
                  {questions[currentQuestion].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswer(index)}
                      className="w-full text-left p-4 border-2 border-border rounded-lg hover:border-edu-blue hover:bg-edu-blue-light transition-all group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-foreground group-hover:text-edu-blue-dark">{option}</span>
                        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-edu-blue group-hover:translate-x-1 transition-all" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <div className="bg-secondary rounded-full h-2">
                  <div
                    className="bg-gradient-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  ></div>
                </div>
                <p className="text-center text-sm text-muted-foreground mt-2">
                  {Math.round(((currentQuestion + 1) / questions.length) * 100)}% Complete
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
