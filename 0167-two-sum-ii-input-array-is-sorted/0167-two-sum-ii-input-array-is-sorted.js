/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(numbers, target) {
    let left = 0
    let right = numbers.length-1
    let current_sum = 0
    while (left < right){
        current_sum = numbers[left]+numbers[right]
        if (current_sum === target){
            return[left+1, right+1]
        }
        else if (current_sum > target){
            right--
        }else{
            left++
        }
    }
};