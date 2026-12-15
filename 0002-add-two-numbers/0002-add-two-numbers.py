# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next
class Solution:
    def addTwoNumbers(self, l1: ListNode | None, l2: ListNode | None) -> ListNode | None:
        carry = 0
        result = ListNode(0)
        current_node = result
        while l1 or l2:
            current_sum = 0
            if l1:
                current_sum+=l1.val
            if l2:
                current_sum+=l2.val
            current_sum+=carry
            if current_sum > 9:
                carry = 1
            else:
                carry = 0
            newNode  = ListNode(current_sum%10)
            current_node.next = newNode
            current_node = current_node.next
            if l1:
                l1 = l1.next
            if l2:
                l2 = l2.next
        if carry:
            newNode = ListNode(carry)
            current_node.next = newNode
        return result.next

