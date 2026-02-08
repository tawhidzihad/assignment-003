// BCS Final Score Calculation Function.
function finalScore (omr) {
    // TotalScore Store Total Number
    let totalScore = 0;
    // Right Number Store right key number.
    let rightNumber = 0;
    // Wrong Number Store wrong key number.
    let wrongNumber = 0;

    // This Condition check parameter data type;
    if(typeof omr === "object"){   
        // Get the Objcet key name
        let keyName = Object.keys(omr);
        // This loop for calculate the total number, include (right, wrong, skip) in Array.
        for(let values of keyName){
            let value = omr[values];
            totalScore += value;
        }
        // This condition check, total score 100 or not.
        if(totalScore === 100){
            // This loop for again recive the 
            for(let objKey in omr){
                if(objKey === "right"){ // recive the right key value.
                    rightNumber = omr[objKey];
                } 
        
                if(objKey === "wrong"){ // recive the wrong key value.
                    wrongNumber = omr[objKey];
                }
            }
        }
        // If total number not equal 100, than it wil 
        else{ return "Invalid" };

        let halfWrongNumber = wrongNumber / 2;
        let finalNumber = rightNumber - halfWrongNumber;
        return Math.round(finalNumber);
    }
    else{ return "Invalid"; }
}