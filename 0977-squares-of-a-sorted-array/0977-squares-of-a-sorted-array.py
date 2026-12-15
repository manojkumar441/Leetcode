class Solution:
    def sortedSquares(self, nums: List[int]) -> List[int]:
        array = []
        for num in nums:
            array.append(num*num)
        return sorted(array)