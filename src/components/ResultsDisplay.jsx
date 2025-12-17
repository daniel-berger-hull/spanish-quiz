

import { PASS_ICON , FAILED_ICON } from '../Global.js';



import './ResultsDisplay.css';

const PASSING_SCORE = 0.6;

const PASSING_MESSAGE = "You have passed!"
const FAILING_MESSAGE = "Oh no, you failed!"


function ResultsDisplay({results}) {


    function reformatScore(score){

        if (score === undefined) score = 0;
        else if (score < 0.0)    score = 0;
        else if (score > 1.0)    score = 1.0;
        
        return score*100;
    }

    function whichIconToDisplay(score){
        if (score >= PASSING_SCORE)
            return PASS_ICON;
        else
            return FAILED_ICON;
    }

    function whichMessageToDisplay(score){
        if (score >= PASSING_SCORE)
            return PASSING_MESSAGE;
        else
            return FAILING_MESSAGE;
    }

   function whichTextColor(score){
        if (score >= PASSING_SCORE)
            return 'pass';
        else
            return 'fail';
    }

    

    function OutcomeSection({score}){

        return (
            <>
                <div id="icon">
                    <img src={ whichIconToDisplay(score)} ></img>

                </div>
                <p id="outcome-message" className={whichTextColor(score)}>{ whichMessageToDisplay(score) }</p>
            </>
        );
    }

    function ScoreSection({score}){

        return (
            <>
               <div id="score-section">
                    <span>Score</span>
                    <span id="score-text">{ reformatScore(results.score()) }%</span>
                    <div className='seperator'></div>
                    <span>Passing Score: 60%</span>
                </div>
                <span>Total Questions: {results.nbrQuestions}</span>
            </>
        );
    }

return ( <div className="results-display">
        <OutcomeSection score={results.score()}/>
        <ScoreSection score={results.score()}/>
    </div> );
}

export default ResultsDisplay;