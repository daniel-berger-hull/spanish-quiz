

import { RESTART_BUTTON_ICON } from '../Global.js';

import './RestartButton.css';

function RestartButton({resetHandler}) {
//           


    return ( 
        <div className="restart-button " onClick={resetHandler} >
            <div className='inner-button'>
                <img src={RESTART_BUTTON_ICON} alt="Snow" />
            </div>
        </div> 
    );
}

export default RestartButton;