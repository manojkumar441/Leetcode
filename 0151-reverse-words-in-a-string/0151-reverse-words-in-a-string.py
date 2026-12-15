class Solution:
    def reverseWords(self, s: str) -> str:
        n=s.split()
        rev=n[::-1]
        output=' '.join(rev)
        return output
        