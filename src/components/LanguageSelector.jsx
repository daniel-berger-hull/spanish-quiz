
import { SPANISH_LANGUAGE , ENGLISH_LANGUAGE } from '../Global.js';
import { SPANISH_LANGUAGE_ICON , ENGLISH_LANGUAGE_ICON } from '../Global.js';


import './LanguageSelector.css';


function LanguageSelector({language,selectionHandler}) {

    
    function languageButtonHandler() {
        
        let value = language === SPANISH_LANGUAGE ? ENGLISH_LANGUAGE : SPANISH_LANGUAGE;
        
        selectionHandler(value);
    }

    return (
        <div className="language-selector">
                <p>Questions asked in</p>

                <div className='language-description'>
                  { language === SPANISH_LANGUAGE ?  <img src={SPANISH_LANGUAGE_ICON}></img> :  <img src={ENGLISH_LANGUAGE_ICON}></img> }                    
                  { language == SPANISH_LANGUAGE ? <p className="spanish-style">Spanish</p>: <p className="english-style">English</p>}
                </div>

               <button onClick={() => languageButtonHandler()}>Change language</button>
        </div>  );

}
export default LanguageSelector;