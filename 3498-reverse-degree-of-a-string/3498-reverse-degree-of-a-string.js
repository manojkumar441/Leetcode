/**
 * @param {string} s
 * @return {number}
 */
var reverseDegree = function(s) {
    const revAlphabet = 'zyxwvutsrqponmlkjihgfedcba';
    let sum = 0;
    for(let i=0; i<s.length; i++){
        let charvalue = revAlphabet.indexOf(s[i])+1
        let position = i+1
        sum += charvalue*position
    }
    return sum
};