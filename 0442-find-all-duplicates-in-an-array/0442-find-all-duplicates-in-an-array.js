/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDuplicates = function(nums) {
    let dup = [];
    nums.sort((a,b)=>a-b)
    for(let i =1 ; i<nums.length; i++){
        if(nums[i]===nums[i-1]){
            dup.push(nums[i]);
        }
    }
    return dup;
}