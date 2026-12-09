class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const frequency = new Map();
        for(let i = 0; i < nums.length; i++){
          if(frequency.has(nums[i])){
            return true;
          }  
            frequency.set(nums[i],i);
        };
        return false;
    }
}
