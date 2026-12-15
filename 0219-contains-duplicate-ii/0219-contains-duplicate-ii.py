class Solution:
    def containsNearbyDuplicate(self, nums: list[int], k: int) -> bool:
        # s = set()
        # for i in range(len(nums)):
        #     if nums[i] in s:
        #         return True
        #     s.add(nums[i])
        #     if len(s)>k:
        #         s.remove(nums[i-k])
        # return False
        seen_map = {}
        for i in range(len(nums)):
            num = nums[i]
            if num in seen_map and i-seen_map[num]<=k:
                return True
            seen_map[num] = i
        return False
           