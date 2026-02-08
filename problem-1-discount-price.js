// Only Number Discount Function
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