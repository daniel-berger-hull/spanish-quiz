
import { NOT_DEFINED_QUIZ, VERB_QUIZ, AVERB_QUIZ, DAYS_MONTHS_QUIZ } from '../Global.js';
import { SPANISH_LANGUAGE , ENGLISH_LANGUAGE } from '../Global.js';
import { QUIZ_MIN_NBR_QUESTIONS  , QUIZ_MAX_NBR_QUESTIONS } from '../Global.js';
import { QUIZ_MIN_NBR_ANSWER_CHOICES  , QUIZ_MAX_NBR_ANSWER_CHOICES } from '../Global.js';


import { DEFAULT_QUIZ_NUM_QUESTIONS ,DEFAULT_NBR_ALTERNATVE_ANWERS } from '../Global.js';

import Randomizer from './Randomizer.js';

import  { SPANISH_VERBS } from './spanish-verbs-short.js';
import  { SPANISH_ADVERBS } from './spanish-adverbs-full';
import  { SPANISH_ALL_TIME_NAME } from './spanish-days-months';



const NOT_FOUND = -1;


//const DEFAULT_NBR_ALTERNATVE_ANWERS = 4;


export class QuizContent {

       constructor(quizType, quizLanguage, nbrAlternateAnswers) {  //nnbrQuestions
            this.quizType = quizType;
            this.quizLanguage = quizLanguage;
            this.nbrQuestions = 0;
            this.allQuestions = [];

            this.nbrAlternateAnswers = nbrAlternateAnswers;
            this.alternateAnswersIndexes = [];            
        }

       isValidQuestionIndex(index) {
            if (index>0 && index<this.nbrQuestions) 
                return true;
            else
                return true;
       }

       getQuizLanguage(){
           return this.quizLanguage;
       }

        getQuestion(index) {
            if ( this.isValidQuestionIndex(index) ) return this.allQuestions[index];
        }

        addQuestion(newQuestion) {
            this.allQuestions.push(newQuestion);
            this.nbrQuestions++;
        }

        addQuestions(fewMoreQuestions) {
            this.allQuestions.push(...fewMoreQuestions);
            this.nbrQuestions += fewMoreQuestions.lenght;
        }

        getAlternateAnswersIndexes(){
            return this.alternateAnswersIndexes;
        }
        
        setAlternateAnswersIndexes(wrongAnswersIndexes){
            if (wrongAnswersIndexes === undefined || wrongAnswersIndexes.lenght === 0 || !Array.isArray(wrongAnswersIndexes))  
                throw new Error("the alternate answers provided to method setAlternateAnswers is not appropriate.");

           this.alternateAnswersIndexes = [...wrongAnswersIndexes];
           this.nbrAlternateAnswers = wrongAnswersIndexes.length;
        }

            

        // The random suggestions are the wrong ansers, that goes aside the good one, so that the user can have different options
        // to choose from 
        getRandomAnswersSuggestions(nbrSuggestions=DEFAULT_QUIZ_NUM_QUESTIONS,goodIndex){    //Note: the default parameter here is not ok, as only those at the end of the list can be default
            
            if (nbrSuggestions < 1) return [];

            let suggestions = [];
            const MAX_INDEX =  this.nbrQuestions;
            let count = 0;

            while(count<nbrSuggestions){

                const nextIndex = Math.floor( Math.random() *  MAX_INDEX  );

                if ( suggestions.indexOf(nextIndex) === NOT_FOUND) {
                    suggestions.push( nextIndex);                    
                    count++;
                }
            }


            let whereIsGoodAnswer = suggestions.indexOf( goodIndex );
            if (whereIsGoodAnswer === -1) {
                console.log(goodIndex + " is missing ");
                const indexToInsert =  Math.floor( Math.random() * suggestions.length);
                suggestions[indexToInsert] = goodIndex;
            } 

            return suggestions;
        }
        

        toString(){ 

            let firstPart = "Quiz Content\nType: " + this.quizType  +
                            "\nNbr Questions: " + this.nbrQuestions;
            let questionsPart = "\n";
            let nbrAlternateAnswersPart = "Nbr Alternate Answers: " + this.nbrAlternateAnswers;
            let alternateAnswersPart = "\n";


            this.allQuestions.forEach((nextQuestion) => { questionsPart =  questionsPart + nextQuestion.toString() + "\n"});
            this.alternateAnswersIndexes.forEach((nextAnswer) => { 
                alternateAnswersPart =  alternateAnswersPart + nextAnswer + "\n"   //Will need to extra the text of the questions here, as nextAnswer should be an object
            });



            return firstPart + questionsPart + nbrAlternateAnswersPart + alternateAnswersPart;
        }


}


export class QuizQuestion {

    constructor(id, spanish, english){
        this.id = id;
        this.spanish = spanish;
        this.english = english;

        this.answersIDs = [];
    }

    getID()              { return this.id;          }   
    getSpanish()         { return this.spanish;     }    
    getEnglish()         { return this.english;     }

    setID(id)            { this.id = id;            }   
    setSpanish(spanish)  { this.spanish = spanish;  }
    setEnglish(english)  { this.english = english;  }

    getWrongAnswers()    { return this.answersIDs;  }
    setWrongAnswers()    { return this.answersIDs;  }


    toString()           { return this.id + 
                                  " - Spanish: " +  this.spanish + 
                                  ", English: " +  this.english }
}


export class QuizBuilder {
  
   constructor(quizType, quizLanguage, nbrQuestions, nbrAlternateAnswers) { 
    
    if ( !this.validateParams(quizType,quizLanguage, nbrQuestions,nbrAlternateAnswers) ) {
        throw new Error("the parameter provided to QuizBuilder are not appropriate.");
    }
    
    this.quizType = quizType;
    this.quizLanguage = quizLanguage;
    this.nbrQuestions = nbrQuestions;
    this.nbrAlternateAnswers = nbrAlternateAnswers;
  }

  validateParams(quizType, quizLanguage, nbrQuestions, nbrAlternateAnswers) {

        let validaParam = true;
        if (quizType <= NOT_DEFINED_QUIZ || quizType > DAYS_MONTHS_QUIZ)   {
            console.log(`Invalid Quiz Type. Value ${quizType} is outside range`)
            validaParam = false;
        }

        if (quizLanguage < SPANISH_LANGUAGE || quizLanguage > ENGLISH_LANGUAGE)   {
            console.log(`Invalid language for the quiz. Value ${quizLanguage} is incorrect, it should be 1(Spanish) or 2(English)`)
            validaParam = false;
        }
        
        if (nbrQuestions < QUIZ_MIN_NBR_QUESTIONS || nbrQuestions > QUIZ_MAX_NBR_QUESTIONS)  {
            console.log(`Invalid Number of questions parameter. Value ${nbrQuestions} is outside range`)
            validaParam = false;
        }

        if (nbrAlternateAnswers < QUIZ_MIN_NBR_ANSWER_CHOICES || nbrAlternateAnswers > QUIZ_MAX_NBR_ANSWER_CHOICES)  {
            console.log(`Invalid Number of questions parameter. Value ${nbrAlternateAnswers} is outside range`)
            validaParam = false;
        }
            
        return validaParam;
  }


  getDataSource(quizType) {

        switch(quizType) {
            case VERB_QUIZ: 
                return SPANISH_VERBS
            case AVERB_QUIZ:  
                return SPANISH_ADVERBS;
            case DAYS_MONTHS_QUIZ:  
                return SPANISH_ALL_TIME_NAME;

        default:
            throw new Error("The quiz type provided to the QuizBuilder object is unkow");
        } 
  }

 
  /* This is the core of the object here, as it produce a list of random questions, based on the
     type of quiz (i.e Verbs, Adverbs, etc).
     the output (a QuizContent object) can be used later, without requiring anymore reference to the initial
     datasource (i.e the Adverbs list, or other) 
  
  */
  generate(){

    console.log(`Generate a quiz of type ${this.quizType}, questions in langue #${this.quizLanguage } with ${this.nbrQuestions} questions...`);


    let dataSource = this.getDataSource(this.quizType);
    let randomizer = new Randomizer( dataSource );
    let content = new QuizContent(this.quizType, this.quizLanguage, DEFAULT_NBR_ALTERNATVE_ANWERS);

    for (let i=0;i<this.nbrQuestions;i++) {

        let nextIndex = randomizer.getRandomIndex();
        let nextElement = dataSource[nextIndex];
        
        content.addQuestion( new QuizQuestion(i, nextElement.spanish, nextElement.english) );
    }

    // Along the list of random question, suggestions of answers (wrong one) is added below...
    const wrongAnswers = content.getRandomAnswersSuggestions(0, DEFAULT_NBR_ALTERNATVE_ANWERS);

    content.setAlternateAnswersIndexes(wrongAnswers);
    
    return content;
  }


}

