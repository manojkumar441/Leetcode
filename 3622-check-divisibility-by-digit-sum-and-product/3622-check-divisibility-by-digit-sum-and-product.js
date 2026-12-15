/**
 * @param {number} n
 * @return {boolean}
 */
var checkDivisibility = function(n) {
    let i = 0;
    let str = String(n)
    let len = str.length;
    let sum = 0;
    let productSum = 1;
    let totalSum = 0;
    while (i<len){
        sum = sum+Number(str[i]);
        i++;
    }
    let j =0 ;
    while (j<len){
        productSum = productSum * Number(str[j]);
        j++;
    }
    totalSum = sum + productSum;
    // return totalSum;
    if(n % totalSum === 0){
        return true;
    }else{
        return false;
    }
    
};