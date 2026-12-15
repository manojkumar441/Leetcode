class Solution:
    def findMaxAverage(self, nums: list[int], k: int) -> float:
        sum_ = 0
        for i in range(0,k):
            sum_+=nums[i]
        max_sum = sum_
        for j in range(k,len(nums)) :
            sum_+=nums[j]-nums[j-k]
            max_sum = max(max_sum, sum_)
        return max_sum/k