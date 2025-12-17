import { useState, useEffect } from 'react';

import InitialUserPanel from './sections/InitialUserPanel.jsx';
import QuizPanel from './sections/QuizPanel.jsx';
import FinalResultsPanel from './sections/FinalResultsPanel.jsx';

import { INITIAL_STATE , QUIZ_IN_PROGESS_STATE ,QUIZ_DISPLAY_RESULTS_STATE } from './Global.js';
import { NOT_DEFINED_QUIZ , VERB_QUIZ , AVERB_QUIZ, DAYS_MONTHS_QUIZ } from './Global.js';

import { quizModelType  } from './Global.js';






//import  { SPANISH_ADVERBS } from './data/spanish-adverbs-full.js';


import './App.css'



function App() {
  
  const [appState, setAppState] = useState(INITIAL_STATE);
  const [quizModel, setQuizModel] = useState(null);

  
 // const [quizLanguage, setQuizLanguage] = useState(1);

  

  useEffect(() => {

      setQuizModel(quizModelType);
    }, []
  );





 function userSelectedQuizHandler(userSelection){
    console.log("Main Component: User has selected " + userSelection)

    if (userSelection < VERB_QUIZ || userSelection > DAYS_MONTHS_QUIZ)   {
      // It is an type of quiz we can't do anything, and we must ignore this event
      userSelection = NOT_DEFINED_QUIZ;
      return;
    }

      setQuizModel(prevResults => ({
          ...prevResults, // Copy all existing properties from the previous state
          quizType: userSelection
      }));

    setAppState(QUIZ_IN_PROGESS_STATE);
 }

 function quizUpdatesHandler(results){

     //Note the is not good, as a type object should not be used this way

      setQuizModel(prevResults => ({
          ...prevResults, // Copy all existing properties from the previous state
          nbrQuestions: results.nbrQuestions, 
          completedAnwers:  results.anwers.completed,
          goodAnwers: results.anwers.good
      }));

      setAppState(QUIZ_DISPLAY_RESULTS_STATE);   
  }

  function languageHandler(newLanguage) {

       setQuizModel(prevResults => ({
          ...prevResults, // Copy all existing properties from the previous state
          questionsLanguage: newLanguage
      })); 

     // setQuizLanguage(newLanguage);
  //const [quizLanguage, setQuizLanguage] = useState(1);


      console.log("Change, questions to be asked in " + newLanguage);
  }

  function resetGame() {
     console.log("Reset Game")

      setQuizModel(prevResults => ({
          ...prevResults, // Copy all existing properties from the previous state
          quizType: NOT_DEFINED_QUIZ,
          completedAnwers:  0,
          goodAnwers: 0
      }));

     setAppState(INITIAL_STATE);
 }

 function AppCoreSection(){
    return (
      <div id="page-core">
        { appState === INITIAL_STATE && <InitialUserPanel quizTypeSelectionHandler={userSelectedQuizHandler} languageSectionHandler={languageHandler}/> }
        { appState === QUIZ_IN_PROGESS_STATE && <QuizPanel model={quizModel}   updateGameHandler={quizUpdatesHandler} /> }
        { appState === QUIZ_DISPLAY_RESULTS_STATE && <FinalResultsPanel quizInfo={quizModel} resetHandler={resetGame}/> }     
      </div>
    );
 }


 return (
    <div id="app">
      <h1 id="page-title" >Spanish Tester </h1>
          <AppCoreSection />
    </div>
  )
}

export default App