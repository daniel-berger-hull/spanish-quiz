import { useState,useEffect  } from 'react';


import { SPANISH_LANGUAGE , ENGLISH_LANGUAGE } from '../Global.js';

import SelectionCard from '../components/SelectionCard.jsx';
import LanguageSelector from '../components/LanguageSelector.jsx';


import {QUIZ_GAMES} from '../Global.js';

import './IntialUserPanel.css';



function InitialUserPanel({quizTypeSelectionHandler, languageSectionHandler}) {


    const [languageVar, setLanguageVar ]   = useState();

     useEffect(() => {
     
           //setQuizModel(quizModelType);

           setLanguageVar(SPANISH_LANGUAGE)
         }, []
       );
     
     


    function quizSelectionHandler(source){
        languageSectionHandler(languageVar);
        quizTypeSelectionHandler(source);
    }
  
    function languageHandler(value){
        //languageSectionHandler(value);
        console.log("InitialUserPanel: language changed to " + value);
        setLanguageVar(value);
    }

    return ( <div id="initial-user-panel">
                <div id="page-core">
                     <p id="instruction-text">Click on one of the quiz type below to start!</p>

                    { QUIZ_GAMES.map( (element, index) => (
                            <SelectionCard  key={element.quizType}
                                            icon={element.icon}
                                            message={element.description} 
                                            selectionHandler={() => quizSelectionHandler(element.quizType) } /> )
                        
                   )}

                    <LanguageSelector language={languageVar} selectionHandler={languageHandler}/>
                </div>          
            </div> );
}

export default InitialUserPanel;