var containsDuplicate = function (nums) {
    let freq = {}
    for (let i = 0; i < nums.length; i++) {
        if (Object.hasOwn(freq, nums[i])) {
            return true
        } else {
            freq[nums[i]] = 1
        }
    }
    return false
};