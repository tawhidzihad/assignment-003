// Text Analyzer For Ai Company.
function analyzeText(str) {
    // Check Input TypeOf, If Type Of Right Than Work Or Return "Invalid".
    if(typeof str === "string"){
        // Check Empty String And String With Space, If Right Than Return "Invalid".
        if(str === "" || str === " "){
            return "Invalid";
        }

        // Cut Sentence To Words.
        let words = str.split(" ");
        // Cut Words To Letters.
        let letters = words.join("");


        // Store First LongWord.
        let longWord = words[0];
        // Store Total Letter
        let tokens = 0;

        // This Loop For Get The Firt Long Word.
        for(let i = 0; i < words.length ; i++){
            if(words[i].length > longWord.length){ // Jodi boro ba soman hoy, r dhukbe na, & first er boro word peye jabo.
                longWord = words[i];
            }
        }

        // This Loop For Count Letter
        for(let i = 1; i <= letters.length; i++){
            tokens = tokens + 1;
        }

        return {
            longwords: longWord,
            token: tokens
        };
    }
    else{ return "Invalid"; };
};