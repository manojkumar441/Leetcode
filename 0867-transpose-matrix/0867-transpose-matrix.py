class Solution:
    def transpose(self, matrix: list[list[int]]) -> list[list[int]]:
        row = len(matrix)
        column = len(matrix[0])
        mat = []
        for i in range (column):
            submat = []
            for j in range(row):
                submat.append(matrix[j][i])
            mat.append(submat)
        return mat
