/**
 * 1. Reverse a String
 * @param {string} str
 * @return {string}
 */
function reverseString(str){
    return str.split('').reverse().join('');
}

/**
 * 2. Find Maximum
 * @param {number[]} nums
 * @return {number}
 */
function findMax(nums){
    return Math.max(...nums);
}

/**
 * 3. Check for Palindrome
 * @param {string} str
 * @return {boolean}
 */
function isPalindrome(str){
    const cleaned = str.toLowerCase();
    const reversed = cleaned.split('').reverse().join('');
    return cleaned === reversed;
}

/**
 * 4. Sum Array Elements
 * @param {number[]} nums
 * @return {number}
 */
function sumArray(nums){
    return nums.reduce((acc, curr) => acc + curr, 0);
}

/**
 * 5. Count Vowels
 * @param {string} str
 * @return {number}
 */
function countVowels(str){
    const matches = str.match(/[aeiouAEIOU]/g);
    return matches ? matches.length : 0;
}

/**
 * 6. Two Sum
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target){
    const map = {};
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (complement in map) {
            return [map[complement], i];
        }
        map[nums[i]] = i;
    }
    return [];
}

/**
 * 7. Flatten a Nested Array
 * @param {Array} arr
 * @return {Array}
 */
function flattenArray(arr){
    return arr.flat(Infinity);
}

/**
 * 8. Group Anagrams
 * @param {string[]} strs
 * @return {string[][]}
 */
function groupAnagrams(strs){
    const map = {};
    for (let str of strs) {
        const sorted = str.split('').sort().join('');
        if (!map[sorted]) {
            map[sorted] = [];
        }
        map[sorted].push(str);
    }
    return Object.values(map);
}

/**
 * 9. Longest Substring Without Repeating Characters
 * @param {string} s
 * @return {number}
 */
function lengthOfLongestSubstring(s){
    let set = new Set();
    let left = 0, maxLength = 0;
    for (let right = 0; right < s.length; right++) {
        while (set.has(s[right])) {
            set.delete(s[left]);
            left++;
        }
        set.add(s[right]);
        maxLength = Math.max(maxLength, right - left + 1);
    }
    return maxLength;
}

/**
 * 10. Deep Clone an Object
 * @param {Object} obj
 * @return {Object}
 */
function deepClone(obj){
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }
    const clone = Array.isArray(obj) ? [] : {};
    for (let key of Object.keys(obj)) {
        clone[key] = deepClone(obj[key]);
    }
    return clone;
}
