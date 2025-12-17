import { useEffect } from 'react';


import './SuccessDisplay.css';

function SuccessDisplay({goodAnswer}) {

    // May be removed..
    useEffect( () => {
            
      //      console.log("SuccessDisplay useEffect");
            
        }, 
        []
    );

    

    const classToUse   = goodAnswer ? 'success animate-text' : 'fail animate-text';
    const messageToUse = goodAnswer ? 'Success!' : 'Fail!';
    

    return ( <div id="text-fading" className="success-display">
               <p id="success-message" className={classToUse}>{messageToUse}</p>           
            </div> );
}

export default SuccessDisplay;