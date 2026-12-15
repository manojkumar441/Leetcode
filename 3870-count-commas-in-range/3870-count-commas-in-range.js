/**
 * @param {number} n
 * @return {number}
 */
var countCommas = function(n) {
    // let commas = 0
    // let len = n.toString().length;
    // if(len<4){
    //     commas=0
    // }
    // for (let i =1000; i<=n; i++){
    //     commas++
    // }
    // return commas;
    if(n<1000){
        return 0
    }return n-999
};