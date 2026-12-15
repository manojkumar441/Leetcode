/**
 * @param {number[]} nums1
 * @return {boolean}
 */
var uniformArray = function(nums1) {
    let nums2=[]
    let j=1
    let k=0
    for(let i=0; i<nums1.length; i++){
        if(nums1[i]%2==0){
            nums2.push(nums1[i])
        }
        else if(k!==j){
            nums2=[nums1[k]-nums1[j]];
            nums2[1]=nums1[1]
        }
    }
    return true
    
};