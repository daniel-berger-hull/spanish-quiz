

import { useState, useEffect  } from 'react';


import { SPANISH_LANGUAGE , ENGLISH_LANGUAGE } from '../Global.js';



import './QuestionDisplay.css';


function QuestionDisplay({question, possibleAnswers, goodIndex, handler}) {


    const [answers,setAnswers] =  useState(possibleAnswers);
    const [goodAnswerIndex,setGoodAnswerIndex] =  useState(goodIndex);


    useEffect( () => {
            console.log("QuestionDisplay: Answer should be " + question + " at  index " + goodIndex);
        }, 
        []
    );

 
    function buttonHandler(event){
        let userAnswer =  parseInt(event.target.id);

        console.log("Used clicked button " + userAnswer + ", and the good index is " + goodAnswerIndex + " so it " + 
            (userAnswer === goodAnswerIndex ? "Pass!" : "Fail!"));

        if (userAnswer === goodAnswerIndex) 
            handler(true);
        else 
            handler(false);
        
    }

    function createAnswerButtons(){
        return (<div className='button-container'>
                    {answers.map((nextAnswer,index) => ( 
                        <button className='answer-button' 
                            key={index} 
                            id={index} 
                            onClick={(e) => buttonHandler(e)}>
                            {  nextAnswer }
                        </button>))}
        </div>);
    }

//{  questionLanguage == SPANISH_LANGUAGE ?  <p>{question.getSpanish()}</p> :  <p>{question.getEnglish()}</p>}
            

    return ( <div className="question-display">
            
               <span className='question-text'>{question}</span>
               <span>is what?</span>
               
             { createAnswerButtons() }
    </div> );
}

export default QuestionDisplay;