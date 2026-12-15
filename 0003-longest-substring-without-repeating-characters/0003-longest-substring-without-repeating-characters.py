class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        seen = set()
        left = 0
        right = 0
        count = 0
        while right < len(s):
            if s[right] in seen:
                seen.remove(s[left])
                left+=1
            else:
                seen.add(s[right])
                count = max(count,right-left+1)
                right+=1
        return count
