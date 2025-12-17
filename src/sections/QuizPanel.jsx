import { useState, useEffect } from 'react';


import QuizProgressBar from '../components/QuizProgressBar.jsx';

import QuestionDisplay from '../components/QuestionDisplay.jsx'
import SuccessDisplay from '../components/SuccessDisplay.jsx';


import { SPANISH_LANGUAGE , ENGLISH_LANGUAGE } from '../Global.js';

import { DEFAULT_QUIZ_NUM_QUESTIONS ,DEFAULT_NBR_ALTERNATVE_ANWERS } from '../Global.js';

import { AnwersStatus } from '../Global.js';
import { QuizBuilder } from '../data/QuizObjects.js';


import './QuizPanel.css';

/*
   Note: The way the results are passed back and forth with the main component (App),
         need a good review here. Should a useContext be used? Or we pass props back and forth?
*/

const NOT_STARTED       = -1;
const QUIZ_IN_PROGRESS  =  1;
const QUIZ_COMPLETED    =  2;

const NOT_SET           = -1;
const BAD_ANSWER        =  0;
const GOOD_ANSWER       =  1;
  


function QuizPanel({model,updateGameHandler}) {

    const [currentPanelState,setCurrentPanelState] = useState(NOT_STARTED);
    const [currentQuestionIndex,setCurrentQuestionIndex] = useState(NOT_STARTED);
    const [lastResult,setLastResult] = useState(0);

    const [globalModel,setGlobalModel] = useState(model);
    const [questionsModel,setQuestionsModel] = useState(null);

                
    useEffect(() => {

        initModel();

        setCurrentPanelState(QUIZ_IN_PROGRESS);
        setCurrentQuestionIndex(0);
        setLastResult(NOT_SET);
    },[]);


    function initModel() {
      console.log("Initialisation of the model...");
      const builder = new QuizBuilder(globalModel.quizType,  
                                      globalModel.questionsLanguage ,
                                      DEFAULT_QUIZ_NUM_QUESTIONS,
                                      DEFAULT_NBR_ALTERNATVE_ANWERS);



      const newQuizData = builder.generate();

      setQuestionsModel(newQuizData);

      const result = newQuizData.toString();
      console.log(result);
    }



    
   function processAnswer(value){

        let newCompletedCount = globalModel.completedAnwers + 1;
        let newGoodAnswers = value ? globalModel.goodAnwers+1 : globalModel.goodAnwers;

        console.log( value ? "Good Answer!" : "Wrong Answer!");
        console.log( "Total Completed: " + newCompletedCount + " and " + newGoodAnswers + " Good Answers");
        
        setLastResult(value ? GOOD_ANSWER : BAD_ANSWER);

         setGlobalModel(prev => ({
                ...prev, // Copy all existing properties from the previous state
                completedAnwers:  newCompletedCount,
                goodAnwers: newGoodAnswers
        }));


        if (newCompletedCount === globalModel.nbrQuestions) {
            setCurrentPanelState(QUIZ_COMPLETED);
        } else {
            setCurrentQuestionIndex(currentQuestionIndex + 1)
        }
   }

   function cancelQuiz(){

      let results = compileStats(globalModel.nbrQuestions,globalModel.goodAnwers);

      updateGameHandler(results);
   }

    // This function is redondant, as the global model could be passed back to the main app 
    function compileStats(){

      let results = Object.create(AnwersStatus);

      results.nbrQuestions = globalModel.nbrQuestions;
      results.anwers.completed = globalModel.completedAnwers;      
      results.anwers.good = globalModel.goodAnwers;

      return results;
   }

 
   function QuestionSection() {


    if (currentPanelState === NOT_STARTED)  return (<div><p>Not Stated</p></div>);

    if (currentPanelState === QUIZ_IN_PROGRESS)  {
        
        const useLanguage = globalModel.questionsLanguage;   
        const question = questionsModel.getQuestion(currentQuestionIndex);
        const questionText =   useLanguage ===  SPANISH_LANGUAGE ? question.getSpanish() : question.getEnglish();
        
        const answersIndexes = questionsModel.getRandomAnswersSuggestions(DEFAULT_NBR_ALTERNATVE_ANWERS,question.id);

        let possibleAnswersArr = [];
        let whereIsGoodAnswer = answersIndexes.indexOf( question.id );
        if (whereIsGoodAnswer === -1) {
                console.log("In QuizPanel, question id " + question + " is missing ");
                const indexToInsert =  Math.floor( Math.random() * answersIndexes.length);
                let modified = answersIndexes;
                answersIndexes[indexToInsert] = question.id;

                console.log("Adjusted Answer list is now:")
                answersIndexes.forEach((nextAnswer) => { 
                        console.log(nextAnswer)
                    }
                );
            } 



        answersIndexes.forEach((index) => {
        
             const answer = questionsModel.getQuestion(index);

             // Will give the suggestions for the answer in the opposite langue...
             const text = questionsModel.quizLanguage === SPANISH_LANGUAGE ?  answer.getEnglish() : answer.getSpanish() ;
                          
             possibleAnswersArr.push(text);
        });


        return (<QuestionDisplay question={questionText} possibleAnswers={possibleAnswersArr} goodIndex={whereIsGoodAnswer} handler={answerHandler}/> );
    }

    if (currentPanelState === QUIZ_COMPLETED)  {
            
          let results = compileStats();
          updateGameHandler(results);

          return (<div><p>CompletedNot Stated</p></div>);
    }
   }

   function AnswerSuccessSection(){

    if (currentPanelState === NOT_STARTED)  return (<div><p>Not Stated</p></div>);

    if (lastResult === NOT_SET)  return (<div><p>Answer the question</p></div>);

    if (lastResult === BAD_ANSWER)  return (<SuccessDisplay goodAnswer={false}/>);
    if (lastResult === GOOD_ANSWER)  return (<SuccessDisplay goodAnswer={true}/>);

   }


    function answerHandler(result){
        
        processAnswer(result);
    }

    return ( <div id="quiz-panel">
                <div id="header-section">
                    <QuizProgressBar  total={globalModel.nbrQuestions} current={globalModel.completedAnwers}   />
                    <span>{globalModel.completedAnwers} question(s) completed out of {globalModel.nbrQuestions}</span>
                    
                </div>
                <div id="page-core">
                    <QuestionSection />
                    <AnswerSuccessSection />
                </div>
              

                <button id="user-action" className='user-button'   onClick={cancelQuiz}> I surrender!</button>
            </div> );

}

export default QuizPanel;