

import spanish_logo from './assets/spanish.png';
import english_logo from './assets/english.png';
import verbs_logo from './assets/verbs.png';
import averbs_logo from './assets/averbs.png';
import days_months_logo from  './assets/days-monthsIcon.png';
import restart_button from './assets/restart.png';


import pass_icon from './assets/PassIcon.png';
import failed_icon from './assets/FailedIcon.png';
import warning_icon from './assets/WarningIcon.png';

export const SPANISH_LANGUAGE        = 1;
export const ENGLISH_LANGUAGE        = 2;

export const INITIAL_STATE               = 1;
export const QUIZ_IN_PROGESS_STATE       = 2;
export const QUIZ_DISPLAY_RESULTS_STATE  = 3;

export const NOT_DEFINED_QUIZ = 0;
export const VERB_QUIZ        = 1;
export const AVERB_QUIZ       = 2;
export const DAYS_MONTHS_QUIZ = 3;
export const NUMBERS_QUIZ     = 4;


export const QUIZ_MIN_NBR_QUESTIONS      = 3;
export const QUIZ_MAX_NBR_QUESTIONS      = 100;
export const QUIZ_MIN_NBR_ANSWER_CHOICES = 2;
export const QUIZ_MAX_NBR_ANSWER_CHOICES = 10;



//If the logo don't work, then perhap you can load them in this module, instead of from MenuIcons.js

export const RESTART_BUTTON_ICON = restart_button;
export const PASS_ICON           = pass_icon;
export const FAILED_ICON         = failed_icon;
export const WARNING_ICON        = warning_icon;


export const SPANISH_LANGUAGE_ICON = spanish_logo;
export const ENGLISH_LANGUAGE_ICON  = english_logo;



export const DEFAULT_QUIZ_NUM_QUESTIONS     = 10;
export const DEFAULT_NBR_ALTERNATVE_ANWERS  = 4;
export const DEFAULT_QUIZ_QUESTIONS_LANGUAGE = ENGLISH_LANGUAGE;



export const QUIZ_GAMES = [
    {  quizType: VERB_QUIZ  , title: "Verbs" ,  icon: verbs_logo,  description: "A quiz where you will be asked different spanish verbs, at different pronums"},
    {  quizType: AVERB_QUIZ , title: "Averbs" , icon: averbs_logo, description: "Common spanish adverbs will choosed at random" },
    {  quizType: DAYS_MONTHS_QUIZ , title: "Days & Months" , icon: days_months_logo, description: "The days, months or seasons in spanish, at random" }

];
      
export const quizModelType = {

      quizType: NOT_DEFINED_QUIZ,
      questionsLanguage: DEFAULT_QUIZ_QUESTIONS_LANGUAGE,
      nbrQuestions: DEFAULT_QUIZ_NUM_QUESTIONS,    //Make sure to keep it to one, to avoid division by 0 in the score function
      completedAnwers : 0 , 
      goodAnwers: 0 ,
      score : function() { return this.goodAnwers/this.nbrQuestions },
      display: function() { console.log(`Total Question: ${this.nbrQuestions}, ${this.goodAnwers} good answers, total score is ${this.score()}`)  }
  }


  
export let AnwersStatus = {
    quizType: NOT_DEFINED_QUIZ,
    nbrQuestions: DEFAULT_QUIZ_NUM_QUESTIONS,    //Make sure to keep it to one, to avoid division by 0 in the score function
    anwers : { completed: 0 , good: 0 },
    
    score : function() { return this.anwers.good/this.nbrQuestions },
    display: function() { console.log(`Total Question: ${this.nbrQuestions}, ${this.anwers.good} good answers, total score is ${this.score()}`)  }
};


