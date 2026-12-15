class Solution:
    def maxArea(self, height: list[int]) -> int:
        left = 0
        right = len(height)-1
        water_level = 0
        while left < right:
            length = min(height[left], height[right])
            breath = right - left
            water_level = max(water_level, length*breath)
            if height[left] < height[right]:
                left+=1
            else:
                right-=1
        return water_level