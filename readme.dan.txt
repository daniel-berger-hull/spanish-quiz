To Do:
=====


  * Include a quiz on the words (There is now a data file in the /src/data folder)

  * Add a way to choose the number of questions to be asked (default is now 10)


 * The Context:  The useContext is not working well, and there is a lot of data that is passed back and forth
                  with the sub components, and the main component App.jsx

 * Find why the score is sometime wrong (See problem of Dec 4)
 
  


Dec 17
=======
   Did Implemented the Days/Months/Season quiz
   Did fix the language selection control (bottom of the page)   
     Note: Was not able to fix the black button for change language --> Tried few css changes, but not working


Dec 8
=====

   Created a Randomizer class that handles all the random distribution curve and all the other random functions
   Removed the random functions and code in the Data File 
   Finished the adverbs quiz
   Did create the data file for the day & month, so ready to start the code

 
Dec 5
=====
  Did fex the restart button image, and added an hover effect that is helping
  Fixed the width of the progress bar also


Dec 4
=====

  Added the possibility to change the language the question is asked (instead of always ask in Spanish and have english buttons).
  There is still error in the score sometime, even if I click on the right button.
  Here is an example...

      Used clicked button 1, and the good index is 3 so it Fail!    (QuestionDisplay  line  62)
      Wrong Answer!                                                 (QuizPanel line  83)

  

Nov 29
======
 
 * Stated the QuizBuilder and QuizContent, but the the QuizContent espcially needs to be finished.
   The questions in the QuizPanel are not asked yet, and once the QuizBuilder and QuizContent are done, you will start from there.
   
 
Potential new Features
=======================

 * Add a number Quiz

 * Review the method compileStats of the QuizPanel: It appears to be redundant

* The is a Global.js and QuizObjects.js: Check is there no redundant code here. Sho

*Canceled* Numbers:  A big number at the center of the screen... Or few numbers at the same time, to avoid too much clicking?
   Note Dec 17: the current form is ok


Result Panel:  Add stars for the score, just like evaluation of project on Amazon///


--------------------------------------------------------------------------------

Done  * Fix the layout of the language Radio button (Intial page)
     The radio are at the bottom left of the icon, and that is  not great



 Done * Implement the days and months quiz 
  (there is a extra item in the Initial screen but  no code is done )


Done * Fix the language label at the bottom of the Spanish/French icons

Done * Change layout in the LanguageSelector.jsx
    The text should be beside the icon, not under as it that too much space for nothing

  Done * Change the layout of the SelectionCard --> The icon and text should be side by side

 Done * Remove all the randomization code from the Verbs and Adverbs FinalResultPanel

 Done Implement the Adverb Quiz 
   The option is there on the front page, but it needs to be Implemented


 Done * Redo the icon of the 'Restart' button of the FinalResultPanel

 Done * The width of the  progress bar is not updated, as you go..