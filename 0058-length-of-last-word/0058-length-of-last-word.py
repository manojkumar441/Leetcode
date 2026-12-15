class Solution:
    def lengthOfLastWord(self, s: str) -> int:
        length = 0
        for i in reversed(s):
            if i!=' ':
                length = length+1
            elif length>0:
                break
        return length