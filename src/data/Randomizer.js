/*
    This class produce a random distruction from a Verb/Advers file, based on the frequencies  on each records
    and then can generate the appropriate random values
*/

export default class Randomizer {

        constructor(dataSource){

            if ( !this.isValidDataSource(dataSource) ) {
                throw new Error("The data sourcer provided to the Randomizer appears invalid! (value is " + dataSource + ")");
            }

            this.dataSource = dataSource;
            this.distributionCurve = [];
            this.maxFreq = 0;

            this.buildDistribution();
        }

        
        isValidDataSource(source){
            if (source === undefined ||  !Array.isArray(source) || source.length < 2) 
                return false
            else
               return true;
        }

        buildDistribution () {
            let index  = 0;
            let currrentMax  = 0;
                        
            this.dataSource.forEach((nextElement) => {

                currrentMax +=  nextElement.frequency;
            
                this.distributionCurve.push(currrentMax);
                index++;  
              })
            
            for (let index = 0; index < this.distributionCurve.length; index++) {
                const next = this.distributionCurve[index];
            
                console.log(`${index} - ${next}`);
            }
            
            this.maxFreq = currrentMax;
            console.log(`Max Freq is ${this.maxFreq}`);
        } 
        
        getRandomIndex ()  {

             if (this.maxFreq === 0 ) {  
                this.buildDistribution();  
              } 
                
               const freq =  Math.floor( Math.random() * this.maxFreq );
               let currrentMax  = 0;
               
               console.log("Random freq is " + freq);
            
            
              for (let index = 0; index < this.distributionCurve.length; index++) {
                const nextFreq = this.distributionCurve[index];
                currrentMax += nextFreq;
            
                console.log(`${index} - ${nextFreq}`);
            
                if (freq < nextFreq)  return index;
                   
              }
              
               return -1;
        }
}