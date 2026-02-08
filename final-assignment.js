// 1: Only Number Discount Function
function newPrice(currentPrice, discount){
    // Check currentPrice TypeOf
    if(typeof currentPrice === "number"){

        // Check discount TypeOf && More Then 0 && Less Than 100
        if(typeof discount === "number" && discount >= 0 && discount < 100){
            let discountPrice = currentPrice * discount / 100;
            let finalPrice = currentPrice - discountPrice;
            return finalPrice.toFixed(3);
        }
        // Is discount not number and more than 100 & less than 0, then return
        else{ return "Invalid"; }
    } 
    else{ return "Invalid"; }
}

// 2: Function For Validation OTP
function validOtp(otp) {
    // This condition check OTP TypeOf
    if(typeof otp === "string"){
        // This condition check OTP length
        if(otp.length === 8){
            
            // This condition check, OTP start with (ph-)
            if(otp.startsWith("ph-")){
                return true;
            }
            // If don't start with (ph-), than return false.
            else{ return false };
        }
        else{ return false}; // If length less than 8, it will return false.
    }
    else{ return "Invalid" };
}

// 3: BCS Final Score Calculation Function.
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

// 4: GonoVote Function
function gonoVote(array){
    let haVotes = 0; // Store haVotes.
    let naVotes = 0; // Store naVotes.

    // Check Input Type, Is Array Or Not.
    if(Array.isArray(array) === true){
        
        // Lop For Get All Votes One By One.
        for(let votes of array){
            // All Votes Now intu lowercase.
            let voteS = votes.toLowerCase();
            if(voteS === "ha"){ // Count Ha Votes
                haVotes++;
            }
            else if(voteS === "na"){ // Count Na Votes.
                naVotes++;
            }
        }

        // Compare All haVotes to naVotes.
        if(haVotes > naVotes){ 
            return true;
        }
        else if(naVotes > haVotes){
            return false;
        }
        else if(haVotes === naVotes){
            return "equal";
        }
    }
    // If input type not an Array it will return.
    else{ return "Invalid" };
}

// 5: Text Analyzer For Ai Company Function.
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
}