class Solution:
    def plusOne(self, digits: list[int]) -> list[int]:
        # Traverse the digits from right to left (least significant to most significant)
        for i in range(len(digits) - 1, -1, -1):
            if digits[i] < 9:
                digits[i] += 1
                return digits
            digits[i] = 0
        
        # If all digits were 9, the loop finishes without returning.
        # We need an array of 1 followed by len(digits) zeros (e.g., [9, 9] -> [1, 0, 0]).
        return [1] + digits