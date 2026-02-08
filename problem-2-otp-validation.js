// Function For Validation OTP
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