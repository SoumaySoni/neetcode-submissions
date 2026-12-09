class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let object = new Map();
        for(let i = 0; i<nums.length; i++){
            let complimentary = target - nums[i];
            if(object.has(complimentary)){
                return [object.get(complimentary), i]
            }
            object.set(nums[i],i);
        }
    }
}
