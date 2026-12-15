class Solution:
    def diagonalSum(self, mat: list[list[int]]) -> int:
        sum = 0
        length = len(mat)
        for i in range (length):
            sum+=mat[i][i]
            if i!=length-1-i:
                sum+=mat[i][length-1-i]
        return sum
