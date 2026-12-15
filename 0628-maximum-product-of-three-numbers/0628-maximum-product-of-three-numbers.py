class Solution:
    def maximumProduct(self, nums: list[int]) -> int:
        num = sorted(nums)
        n = len(num)
        print(n)
        num1 = num[n-1]*num[n-2]*num[n-3]
        num2 = num[0]*num[1]*num[n-1]
        Max = max(num1,num2)
        return Max