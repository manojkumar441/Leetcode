/**
 * @param {number[]} nums
 * @return {number}
 */
var smallestIndex = function(nums) {
    for(let i=0; i<nums.length; i++){
        let str = nums[i].toString()
        let sum = 0
        for(let char of str){
            sum+=Number(char)
        }
        if(sum === i){
            return i
        }
    }
    return -1
};