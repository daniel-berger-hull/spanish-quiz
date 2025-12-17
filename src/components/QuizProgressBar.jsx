import './QuizProgressBar.css';

function QuizProgressBar({total,current}) {
                            

    function getCompletionLevel(total,current){

        if (total < 0) return 0;
        
        
        if (current < 0) current = 0;
        if (current > total) current = total;
        
        const level = Math.floor(  (current/total) * 100);
        
        return level + "%";
    }

  
  

    const currentLevel = {
        width: getCompletionLevel(total,current)
      };

    return ( <div className="meter">
                  
                  <div className='inner-bar' style={currentLevel}>
                       
                  </div>
             </div>);
}

export default QuizProgressBar;