class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        freq = dict()
        ans = 0
        max_freq = 0
        l = 0
        for r in range(len(s)):
            if s[r] not in freq:
                freq[s[r]] = 1
            else:
                freq[s[r]]+=1
            max_freq = max(max_freq, freq[s[r]]) 
            if((r-l+1) - max_freq > k):
                freq[s[l]] -=1
                l+=1
            ans = max(ans,r-l+1)
        return ans

