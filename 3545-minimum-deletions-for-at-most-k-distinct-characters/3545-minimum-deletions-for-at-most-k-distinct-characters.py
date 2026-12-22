class Solution:
    def minDeletion(self, s: str, k: int) -> int:
        freq = {}
        for i in s:
            if i in freq:
                freq[i] += 1
            else:
                freq[i] = 1
        if len(freq) <= k:
            return 0
        elif len(freq) > k:
            d = len(freq) - k 
            counts = list(freq.values())
            counts.sort()
            deletions = 0
            for i in range(d):
                deletions += counts[i]
            return deletions