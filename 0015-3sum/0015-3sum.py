class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        res=[]
        nums.sort()
        for i, a in enumerate(nums):
            # skip duplicate from the first element.
            if i>0 and a == nums[i-1]:
                continue
            l,r=i+1,len(nums)-1
            while l<r:
                threesum=a+nums[l]+nums[r]
                if threesum>0:
                    r-=1
                elif threesum<0:
                    l+=1
                else:
                    # found a vaild triplets
                    res.append([a,nums[l],nums[r]])
                    l+=1
                    # skip duplicate for the left pointer.
                    while l<r and nums[l]==nums[l-1]:
                        l+=1
        return res