class Solution:
    def reverse(self, x: int) -> int:
        sign=0
        if x<0:
            sign=-1
        else:
            sign=1
        x=abs(x)
        s=str(x)
        rev=int(s[::-1])
        rev = rev*sign
        if rev<-2**31 or rev>2**31-1:
            return 0
        return rev