

import './SelectionCard.css';


function SelectionCard({title,icon, message, selectionHandler}) {


    function defaultClickHander(){
        console.log("Default click hander " );
    }

    function whichHandlerToUse(passedName){

        if (selectionHandler !== undefined) 
            return selectionHandler();
        else 
            return defaultClickHander();
    }
    
    // There is a magic bullet below for the  width, and I should try to find a better way...
     
    return ( <div className="selection-card" onClick={ whichHandlerToUse }>
                    <div className='logo'>
                        <img src={icon} width={80} / >    
                    </div>
                    <p className='main-text'>{message}</p>
            </div> );
}

export default SelectionCard;