/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {
    let temp = x
    let rem = 0
    while(x>0){
        let digit = x%10;
        rem = rem*10+digit;
        x = Math.floor(x/10);
    }
    if(temp == rem){
        return true;
    }else{
        return false;
    }

};