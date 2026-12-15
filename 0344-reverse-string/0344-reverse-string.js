/**
 * @param {character[]} s
 * @return {void} Do not return anything, modify s in-place instead.
 */
var reverseString = function(s) {
    let mid = s.length/2;
    let i=0;
    while(i<mid){
        [s[i],s[s.length-i-1]] = [s[s.length-i-1],s[i]];
        i++;
    }
};