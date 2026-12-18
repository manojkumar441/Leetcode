class Solution:
    def isValid(self, s: str) -> bool:
        pairs = { ')':'(',']':'[','}':'{'}
        stack = []
        for i in s:
            if i=='(' or i=='[' or i=='{':
                stack.append(i)
            else:
                value = pairs[i]
                if stack:
                    if stack[-1]!=value:
                        return False
                    else:
                        stack.pop()
                else:
                    return False
        if len(stack) == 0:
            return True
        else:
            return False