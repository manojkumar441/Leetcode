/**
 * @param {number[]} nums
 * @return {number[]}
 */
var rearrangeArray = function(nums) {
    let positive = [];
    let negative = [];
    let result=[];
    for(let i=0;i<nums.length; i++){
        if(nums[i]>=0){
            positive.push(nums[i]);
        }else{
            negative.push(nums[i]);
        }
    }
    let i=0;
    let j=0;
    while(i<positive.length && j<negative.length){
        result.push(positive[i]);
        result.push(negative[j]);
        i++;
        j++;
    }
    while(i<positive.length){
        result.push(positive[i]);
        i++;
    }
    while(j<negative.length){
        result.push(negative[j]);
        j++;
    }
    return result;
};