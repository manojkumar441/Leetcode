/**
 * @param {number} n
 * @return {number}
 */
var countCommas = function(n) {
    let total = 0;
    let start = 1000;
    let commas = 1;
    while(start<=n){
        let end = start*1000-1;
        if(end>n){
            end = n;
        }
        let count = end - start+1;
        total = total+count*commas;
        start *= 1000;
        commas++;
    }
    return total

};