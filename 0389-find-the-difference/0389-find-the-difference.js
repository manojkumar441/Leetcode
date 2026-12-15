/**
 * @param {string} s
 * @param {string} t
 * @return {character}
 */
var findTheDifference = function(s, t) {
    let s1 = s.split('').sort().join('')
    let t1 = t.split('').sort().join('')
    // console.log(s1)
    // console.log(t1)
    let str = ''
    for(let i=0; i<t1.length; i++){
        if(s1[i]!==t1[i]){
            return t1[i]
        }
    }
    return t1[t1.length-1]
};