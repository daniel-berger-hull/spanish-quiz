import ResultsDisplay from '../components/ResultsDisplay.jsx';


import RestartButton from '../components/RestartButton.jsx';

import { RESTART_BUTTON_ICON } from '../Global.js';


import './FinalResultsPanel.css';


function FinalResultsPanel({quizInfo,resetHandler}) {
    return ( <div id='results-panel'>
        <h3>Final Result</h3>

        <ResultsDisplay results={quizInfo}/>
        <RestartButton resetHandler={resetHandler}/>
    </div> );
}

export default FinalResultsPanel;