import React, { useState } from 'react';
import { ChevronRight, Check, X, AlertCircle } from 'lucide-react';

const WaterExamPrep = () => {
  const [screen, setScreen] = useState('landing'); // landing, demo, quiz, results, signup
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [email, setEmail] = useState('');
  const [signupType, setSignupType] = useState(null);

  const questions = [
    {
      id: 1,
      question: "In the activated sludge process, what is the primary purpose of the aeration basin?",
      options: [
        "Remove grit and sand from incoming wastewater",
        "Provide oxygen to microorganisms that decompose organic matter",
        "Separate solids from liquids through settling",
        "Disinfect treated effluent before discharge"
      ],
      correctAnswer: 1,
      explanation: "The aeration basin supplies dissolved oxygen to aerobic microorganisms. These microbes consume organic matter in the wastewater, reducing BOD (biochemical oxygen demand). Without adequate aeration, treatment fails and water quality suffers."
    },
    {
      id: 2,
      question: "What does BOD (Biochemical Oxygen Demand) measure?",
      options: [
        "The total amount of oxygen in the water",
        "The amount of organic matter that can be decomposed by microorganisms",
        "The pressure of oxygen dissolved in wastewater",
        "The rate at which oxygen diffuses into the aeration basin"
      ],
      correctAnswer: 1,
      explanation: "BOD measures the mass of oxygen required by microorganisms to decompose organic matter in wastewater over 5 days at 20°C. Higher BOD indicates more organic pollution. Typical raw sewage has BOD of 200-300 mg/L."
    },
    {
      id: 3,
      question: "Calculate the flow rate through a channel if 180,000 gallons pass through in 30 minutes.",
      options: ["3,000 GPM", "5,400 GPM", "6,000 GPM", "10,800 GPM"],
      correctAnswer: 2,
      explanation: "Flow rate (GPM) = Total gallons ÷ Time in minutes. Flow = 180,000 gal ÷ 30 min = 6,000 GPM. This calculation is essential for monitoring treatment plant hydraulic capacity."
    },
    {
      id: 4,
      question: "What is the primary purpose of the primary clarifier (settling tank)?",
      options: [
        "To provide oxygen for biological treatment",
        "To remove grit and settle out easily settleable solids",
        "To disinfect the wastewater with chlorine",
        "To increase the pH of the wastewater"
      ],
      correctAnswer: 1,
      explanation: "The primary clarifier removes suspended solids and organic matter by gravity settling. Solids settle to form sludge while grease floats. Typically removes 50-65% of suspended solids and 25-40% of BOD."
    },
    {
      id: 5,
      question: "In chlorination, what is the main reason for applying chlorine to treated wastewater?",
      options: [
        "To increase the oxygen content of the water",
        "To disinfect the water and kill pathogens",
        "To adjust the pH of treated effluent",
        "To remove remaining suspended solids"
      ],
      correctAnswer: 1,
      explanation: "Chlorination is the disinfection step that kills harmful bacteria, viruses, and protozoa before discharge. Free chlorine residual (typically 0.5-1.0 mg/L) must be maintained to prevent regrowth."
    },
    {
      id: 6,
      question: "What does a return activated sludge (RAS) pump do?",
      options: [
        "Removes treated wastewater from the system",
        "Returns settled microorganisms from the clarifier back to the aeration basin to maintain biomass",
        "Pumps raw wastewater to the treatment plant",
        "Disposes of excess sludge to a landfill"
      ],
      correctAnswer: 1,
      explanation: "RAS pumps recirculate settled activated sludge from the secondary clarifier back to the aeration basin. This maintains the mixed liquor suspended solids (MLSS) concentration needed for effective treatment."
    },
    {
      id: 7,
      question: "A tank is 40 feet long, 30 feet wide, and contains water 8 feet deep. What is the volume in gallons? (1 cubic foot = 7.48 gallons)",
      options: ["8,976 gallons", "59,520 gallons", "71,808 gallons", "119,680 gallons"],
      correctAnswer: 2,
      explanation: "Volume = Length × Width × Depth = 40 ft × 30 ft × 8 ft = 9,600 cubic feet. In gallons: 9,600 cu ft × 7.48 gal/cu ft = 71,808 gallons."
    },
    {
      id: 8,
      question: "What is the main purpose of sludge digestion?",
      options: [
        "To increase the volume of sludge for disposal",
        "To stabilize organic matter and reduce volume, pathogens, and odor",
        "To increase the nitrogen content of sludge",
        "To remove grit from wastewater treatment"
      ],
      correctAnswer: 1,
      explanation: "Anaerobic digestion stabilizes sludge by converting organic matter to biogas (methane and CO2). This reduces sludge volume by 40-50%, kills pathogens, and reduces odors. Biogas can be used for energy."
    },
    {
      id: 9,
      question: "According to California regulations, which is NOT a primary responsibility of a Grade 1 operator?",
      options: [
        "Monitoring and maintaining treatment processes",
        "Maintaining safety protocols and equipment",
        "Designing new treatment plants from scratch",
        "Keeping operational records and logs"
      ],
      correctAnswer: 2,
      explanation: "Grade 1 operators manage day-to-day operations, safety, and record-keeping. Designing plants is an engineering responsibility. Operators follow designs and procedures established by engineers."
    },
    {
      id: 10,
      question: "What is the purpose of the secondary clarifier in activated sludge?",
      options: [
        "To provide aeration for microorganisms",
        "To separate settled sludge from treated water and allow discharge",
        "To add chlorine for disinfection",
        "To remove grit from incoming wastewater"
      ],
      correctAnswer: 1,
      explanation: "The secondary clarifier removes microorganisms from treated water by settling. Clarified effluent goes to disinfection, while settled sludge returns to aeration as RAS or is removed as waste."
    }
  ];

  const handleAnswerClick = (index) => {
    setSelectedAnswer(index);
    const isCorrect = index === questions[currentQuestion].correctAnswer;
    if (isCorrect) setScore(score + 1);
    setAnsweredQuestions([...answeredQuestions, { q: currentQuestion, a: index, correct: isCorrect }]);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setScreen('results');
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setAnsweredQuestions([]);
    setScreen('landing');
  };

  const handleSignup = (type) => {
    setSignupType(type);
    // In production, you'd call Stripe or Mailchimp API here
    console.log(`User signed up for: ${type}, Email: ${email}`);
    alert(`Thanks for signing up for ${type}! Check your email for next steps.`);
    resetQuiz();
  };

  // Landing Screen
  if (screen === 'landing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
        {/* Navigation */}
        <nav className="bg-white shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="text-2xl font-bold text-blue-600">WaterPrep</div>
            <div className="text-sm text-gray-600">California Wastewater Grade 1</div>
          </div>
        </nav>

        {/* Hero */}
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Pass Your Water Certification Exam on the First Try
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Practice with real exam questions. Get instant explanations. Study on your phone, anytime.
              </p>
              <button
                onClick={() => setScreen('quiz')}
                className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition text-lg gap-2"
              >
                Try the Demo <ChevronRight size={24} />
              </button>
              <p className="text-gray-600 mt-4 text-sm">
                Take a 10-question sample quiz. No signup required.
              </p>
            </div>

            {/* Problem Section */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Current Tools Fall Short</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex gap-3">
                  <X className="text-red-500 flex-shrink-0 mt-1" />
                  <span><strong>Expensive:</strong> $60–$400 for outdated software</span>
                </li>
                <li className="flex gap-3">
                  <X className="text-red-500 flex-shrink-0 mt-1" />
                  <span><strong>Fragmented:</strong> Scattered materials, inconsistent formats</span>
                </li>
                <li className="flex gap-3">
                  <X className="text-red-500 flex-shrink-0 mt-1" />
                  <span><strong>Poor UX:</strong> No mobile apps, clunky interfaces</span>
                </li>
                <li className="flex gap-3">
                  <X className="text-red-500 flex-shrink-0 mt-1" />
                  <span><strong>No Feedback:</strong> Questions without explanations</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-20 bg-white rounded-lg shadow-lg p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">How WaterPrep Works</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
                <h3 className="font-bold text-lg mb-2">Real Exam Questions</h3>
                <p className="text-gray-600">Practice questions aligned to California certification exam topics</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">2</span>
                </div>
                <h3 className="font-bold text-lg mb-2">Instant Explanations</h3>
                <p className="text-gray-600">AI tutor explains every answer so you truly understand the material</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">3</span>
                </div>
                <h3 className="font-bold text-lg mb-2">Mobile First</h3>
                <p className="text-gray-600">Study on your schedule, on your phone or computer</p>
              </div>
            </div>
          </div>

          {/* Pricing Preview */}
          <div className="mt-20 bg-gray-900 text-white rounded-lg shadow-lg p-12">
            <h2 className="text-3xl font-bold mb-8 text-center">Simple Pricing</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="border border-gray-700 rounded-lg p-8">
                <h3 className="text-2xl font-bold mb-4">Free Tier</h3>
                <p className="text-4xl font-bold mb-6">$0</p>
                <ul className="space-y-3 text-gray-300">
                  <li>✓ 5 practice questions/day</li>
                  <li>✓ Basic flashcards</li>
                  <li>✓ Study tracking</li>
                </ul>
              </div>
              <div className="bg-blue-600 rounded-lg p-8 border-2 border-blue-400">
                <div className="text-sm font-semibold mb-2 text-blue-100">MOST POPULAR</div>
                <h3 className="text-2xl font-bold mb-4">Pro Tier</h3>
                <p className="text-4xl font-bold mb-2">$12.99<span className="text-lg text-gray-200">/month</span></p>
                <p className="text-blue-100 mb-6">Pre-launch: $9.99/month</p>
                <ul className="space-y-3 text-gray-100">
                  <li>✓ Unlimited practice questions</li>
                  <li>✓ Full exam simulations</li>
                  <li>✓ AI tutor explanations</li>
                  <li>✓ Progress tracking & weak areas</li>
                  <li>✓ Multiple certifications</li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-20 text-center">
            <p className="text-gray-700 mb-6 text-lg">Ready to pass your exam?</p>
            <button
              onClick={() => setScreen('quiz')}
              className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition text-lg gap-2"
            >
              Try 10-Question Demo <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-900 text-gray-400 py-8 mt-20">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <p>© 2026 WaterPrep. Helping operators pass certification exams.</p>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Screen
  if (screen === 'quiz') {
    const q = questions[currentQuestion];
    const isAnswered = selectedAnswer !== null;
    const isCorrect = isAnswered && selectedAnswer === q.correctAnswer;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-8">
        <div className="max-w-2xl mx-auto px-4">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold text-gray-600">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <button
                onClick={resetQuiz}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Exit
              </button>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-8">{q.question}</h2>

            {/* Options */}
            <div className="space-y-3 mb-8">
              {q.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => !isAnswered && handleAnswerClick(index)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 rounded-lg border-2 transition ${
                    !isAnswered
                      ? 'border-gray-300 hover:border-blue-400 hover:bg-blue-50 cursor-pointer'
                      : selectedAnswer === index
                        ? isCorrect
                          ? 'border-green-500 bg-green-50'
                          : 'border-red-500 bg-red-50'
                        : index === q.correctAnswer
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-300 opacity-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        !isAnswered
                          ? 'border-gray-400'
                          : selectedAnswer === index
                            ? isCorrect
                              ? 'border-green-500 bg-green-500'
                              : 'border-red-500 bg-red-500'
                            : index === q.correctAnswer
                              ? 'border-green-500 bg-green-500'
                              : 'border-gray-300'
                      }`}
                    >
                      {isAnswered && selectedAnswer === index && (
                        isCorrect ? <Check size={16} className="text-white" /> : <X size={16} className="text-white" />
                      )}
                      {isAnswered && index === q.correctAnswer && selectedAnswer !== index && (
                        <Check size={16} className="text-white" />
                      )}
                    </div>
                    <span className="font-medium text-gray-900">{option}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Explanation */}
            {showExplanation && (
              <div className={`p-4 rounded-lg border-l-4 mb-6 ${
                isCorrect
                  ? 'bg-green-50 border-green-500'
                  : 'bg-blue-50 border-blue-500'
              }`}>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    {isCorrect ? (
                      <Check className="text-green-600" size={20} />
                    ) : (
                      <AlertCircle className="text-blue-600" size={20} />
                    )}
                  </div>
                  <div>
                    <p className={`font-semibold mb-2 ${isCorrect ? 'text-green-900' : 'text-blue-900'}`}>
                      {isCorrect ? 'Correct!' : 'Here\'s why:'}
                    </p>
                    <p className={`text-sm ${isCorrect ? 'text-green-800' : 'text-blue-800'}`}>
                      {q.explanation}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Next Button */}
            {isAnswered && (
              <button
                onClick={handleNext}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                {currentQuestion === questions.length - 1 ? 'See Results' : 'Next Question'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  if (screen === 'results') {
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 70;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${
              passed ? 'bg-green-100' : 'bg-blue-100'
            }`}>
              {passed ? (
                <Check className="text-green-600" size={40} />
              ) : (
                <AlertCircle className="text-blue-600" size={40} />
              )}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              You Scored {score}/{questions.length}
            </h2>
            <p className="text-5xl font-bold text-blue-600 mb-6">{percentage}%</p>

            <p className={`text-lg mb-8 ${passed ? 'text-green-700' : 'text-gray-700'}`}>
              {passed
                ? '🎉 Great job! You\'re on track to pass. The Pro tier includes thousands of practice questions to get you ready.'
                : 'Good effort! The Pro tier provides unlimited practice, detailed explanations, and AI tutoring to help you master each topic.'}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-10 py-8 border-t border-b border-gray-200">
              <div>
                <p className="text-gray-600 text-sm">Correct Answers</p>
                <p className="text-2xl font-bold text-gray-900">{score}/{questions.length}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Topics Covered</p>
                <p className="text-2xl font-bold text-gray-900">10/15</p>
              </div>
            </div>

            {/* CTA to Signup */}
            <div className="space-y-4">
              <button
                onClick={() => setScreen('signup')}
                className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition text-lg"
              >
                Get Unlimited Practice
              </button>
              <button
                onClick={resetQuiz}
                className="w-full bg-gray-200 text-gray-900 py-4 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                Try Another Demo
              </button>
            </div>

            <p className="text-gray-600 text-sm mt-6">
              The full version includes hundreds of questions across all California operator certifications.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Signup Screen
  if (screen === 'signup') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-lg p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">
              Ready to Pass Your Exam?
            </h2>
            <p className="text-gray-600 text-center mb-8">
              Join thousands of operators preparing for certification
            </p>

            {/* Email Input */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            {/* CTA Options */}
            <div className="space-y-4">
              <button
                onClick={() => handleSignup('7-day-free-trial')}
                disabled={!email}
                className={`w-full py-4 rounded-lg font-semibold text-lg transition ${
                  email
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Start 7-Day Free Trial
              </button>
              <button
                onClick={() => handleSignup('free-beta')}
                disabled={!email}
                className={`w-full py-4 rounded-lg font-semibold text-lg transition border-2 ${
                  email
                    ? 'border-blue-600 text-blue-600 hover:bg-blue-50'
                    : 'border-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Join Free Beta
              </button>
            </div>

            <p className="text-gray-600 text-sm text-center mt-8">
              Free trial includes unlimited practice questions, explanations, and progress tracking for 7 days.<br/>
              <span className="text-xs">After trial: $9.99/month (limited-time pre-launch price)</span>
            </p>

            <button
              onClick={() => setScreen('results')}
              className="w-full mt-6 text-gray-600 hover:text-gray-900 text-sm font-semibold"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default WaterExamPrep;
