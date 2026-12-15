class Solution:
    def isPowerOfTwo(self, n: int) -> bool:
        for num in range(31):
            if n == 2**num:
                return True
        return False
                