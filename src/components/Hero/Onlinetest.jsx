import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api";
import { AuthContext } from "../../context/AuthContext";

function OnlineTest() {
  if(sessionStorage.length === 0) {
      window.location = '/';
  }
  const sessData = JSON.parse(sessionStorage.userData);
  ////console.log('sessData onlinetest',sessData);

  const [readonly, setReadonly] = useState(false);
  useEffect(() => {
    if(sessData.step >= 2) {
      setReadonly(true);
    }
  }, [sessData.step])

  const { sessUserData } = useContext(AuthContext);
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [resultData, setResultData] = useState(null);
  
  //const [questions, setQues] = useState([]);

  const dummyQuestions = [
    {
      id: 1,
      question: "Which of the following is a NoSQL database used in MERN stack?",
      options: ["MySQL", "MongoDB", "PostgreSQL", "Oracle"],
      correct: "MongoDB",
    },
    {
      id: 2,
      question: "Which library is used in MERN for building UI?",
      options: ["Vue.js", "Angular", "React", "jQuery"],
      correct: "React",
    },
    {
      id: 3,
      question: "Which runtime environment is used in MERN?",
      options: ["Python", "Node.js", "Java", "PHP"],
      correct: "Node.js",
    },
    {
      id: 4,
      question: "Which HTTP method is used to create new data in REST API?",
      options: ["GET", "POST", "PUT", "DELETE"],
      correct: "POST",
    },
    {
      id: 5,
      question: "Which hook is used in React for managing state?",
      options: ["useEffect", "useState", "useRef", "useMemo"],
      correct: "useState",
    },
  ];
  //setQues(dummyQuestions);
  const [questions, setQues] = useState(dummyQuestions);

  useEffect(() => {
    async function fetchQues() {
      const questionData = await API.post("/auth/question", { test_id: 1 });
      const quesData = JSON.parse(JSON.stringify(questionData.data.data));
      //console.log("questionData111", quesData);
      //return questionData.data.data;
      setQues(quesData);
    }
    fetchQues();
}, []);

  
  //console.log("questions", questions);
/*
  */
  //const [questions] = useState(dummyQuestions);
//setQuestions(dummyQuestions);
  //console.log(dummyQuestions);

  //const [questions] = useState(dummyQuestions);
  /*
  const handleAnswerSelect = (qid, option, selected_option_index) => {
    const obj = {"qid": qid, "selected_option_index": selected_option_index, "selected_option":option}
    setAnswers({ ...answers, obj });
  };
  */
  const handleAnswerSelect = (qid, option, selected_option_index) => {
    //console.log('selected_option_index',selected_option_index);
    setAnswers({ ...answers, [qid]: option });
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = () => {
    let attempted = 0;
    let correct = 0;

    questions.forEach((q) => {
      if (answers[q.id]) {
        attempted++;
        if (answers[q.id] === q.correct) correct++;
      }
    });

    const skipped = questions.length - attempted;

    setResultData({
      total: questions.length,
      attempted,
      skipped,
      correct,
      scorePercent: ((correct / questions.length) * 100).toFixed(2),
    });

    //setShowResult(true);
    
  };

  useEffect(() => {
      async function submitTest() {
        if(resultData) {
          const testData = await API.post("/auth/submit-test", { user_id: sessData.id, test_id: 1, answers_json: JSON.stringify(answers), result_json: JSON.stringify(resultData), score: parseInt(resultData.scorePercent)});

          //User sess to be updated


          //const quesData = JSON.parse(JSON.stringify(questionData.data.data));
          //console.log('sessDataid',sessData.id)
          //console.log('answers',answers)
          //console.log('testData',testData.data.status)

          if(testData.data.status) {
            sessUserData({email: sessData.email});
            window.location = '/interview';
          }
        }
        //console.log("questionData111", quesData);
        //return questionData.data.data;
        //setQues(quesData);
        
      }
      submitTest();
  
    }, [answers, resultData]);

  const currentQ = questions[currentIndex];

  
  //console.log('questions',questions);

  return (
    
   <div className="bg-white w-full max-w-5xl mx-auto p-10 rounded-2xl shadow-2xl relative flex flex-col md:flex-row gap-8">
  {/* Left Side - Question Section */}
  {(!readonly && 
  <div className="flex-1">
    <h2 className="text-3xl font-bold text-center text-gray-900">
      Online Test
    </h2>
    <p className="text-center text-gray-500 mt-1">
      Answer the following questions carefully
    </p>

    {/* Progress Bar */}
    <div className="w-full bg-gray-200 h-3 rounded-full mt-6">
      <div
        className="h-3 rounded-full bg-orange-500 transition-all duration-500"
        style={{
          width: `${((currentIndex + 1) / questions.length) * 100}%`,
        }}
      ></div>
    </div>

    <p className="text-sm text-gray-600 mt-2 text-right">
      {currentIndex + 1}/{questions.length}
    </p>

    <div className="mt-6">
      <h3 className="text-lg font-semibold text-gray-800">
        {currentQ.question}
      </h3>

      <div className="mt-4 space-y-3">
        {currentQ.options.map((opt, idx) => (
          <label
            key={idx}
            className={`block border rounded-lg px-4 py-3 cursor-pointer font-medium transition-all ${
              answers[currentQ.id] === opt
                ? "bg-orange-500 text-white border-orange-500"
                : "hover:bg-orange-100 border-gray-300 text-gray-700"
            }`}
          >
            <input
              type="radio"
              name={`q-${currentQ.id}`}
              value={opt}
              checked={answers[currentQ.id] === opt}
              onChange={() => handleAnswerSelect(currentQ.id, opt, idx)}
              className="hidden"
            />
            {opt}
          </label>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex justify-between mt-8">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="px-6 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 font-semibold disabled:opacity-50"
        >
          ⬅ Previous
        </button>

        {currentIndex === questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            className="px-6 py-2 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600"
          >
            Submit
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-6 py-2 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600"
          >
            Next ➡
          </button>
        )}
      </div>
    </div>
  </div>
  )}

  {/* Right Side - Question Navigator */}
  {(!readonly && 
  <div className="w-full md:w-48 flex flex-col gap-3 overflow-y-auto max-h-[280px] mt-50">
    {questions.map((q, i) => {
      const userAns = answers[q.id];
      const isAttempted = userAns !== undefined;
      const isCorrect =
        isAttempted &&
        String(userAns).trim() === String(q.correct).trim(); // fixed key to 'correct'

        //console.log('isAttempted',isAttempted)
      
      return (

        (!isAttempted) ? "" :
        <button
          key={i}
          onClick={() => setCurrentIndex(i)}
          className={`w-full flex items-center justify-between py-3 px-4 rounded-lg font-medium border transition-all ${
            isAttempted
              ? "bg-orange-100 text-orange-700 border-orange-400"
              : ""
          }`}
        >
          <span>Question {i + 1}</span>
          {/*isAttempted &&
            (isCorrect ? (
              <span className="text-gray-600 text-lg">✔</span>
            ) : (
              <span className="text-red-500 text-lg">✖</span>
            ))*/}
        </button>
      )
    })}
  </div>
  )}


  {/* Result Modal */}
  {showResult && resultData && (
    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-2xl text-center space-y-4 w-96 border border-gray-200">
        <h2 className="text-2xl font-bold text-orange-500">📊 Test Result</h2>
        <div className="text-gray-700 space-y-1">
          <p>Total Questions: {resultData.total}</p>
          <p>Attempted: {resultData.attempted}</p>
          <p>Skipped: {resultData.skipped}</p>
          <p>Correct: ✅ {resultData.correct}</p>
          <p className="font-semibold text-lg">
            Score: {resultData.scorePercent}%
          </p>
        </div>
        <button
          onClick={() => navigate("/interview")}
          className="mt-4 px-6 py-2 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600"
        >
          Close & Go to Interview
        </button>
      </div>
    </div>
  )}

  {/* Readonly View */}
  {readonly && (
    <div className="mt-10 text-center">
      <h1 className="text-2xl font-bold text-orange-500">
        You have attended the test.
      </h1>
      <p className="text-gray-600 mt-4 leading-relaxed">
        You already attended the test.
      </p>
    </div>
  )}
</div>



    
  )
}

export default OnlineTest;
 