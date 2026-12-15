/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var missingMultiple = function(nums, k) {
    let multiple = k;
    for(let i=0; i<nums.length; i++){
        if(nums[i] === multiple){
            multiple = multiple+k;
            i=-1;
        }
    }
    return multiple;
};