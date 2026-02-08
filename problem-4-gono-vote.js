// GonoVote Function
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
};