/*1

const haystack = "sadbutsad";
const needle = "sad";

const result = haystack.indexOf(needle);
console.log(result);

*/

/*2

const haystack = "leetcode";
const needle = "leeto";

const result = haystack.indexOf(needle);
console.log(result); 

*/

/*3
const strs = ["flower", "flow", "flight"];

function longestCommonPrefix(arr) {
    if (!arr.length) return "";
    let prefix = arr[0];
    for (let i = 1; i < arr.length; i++) {
        while (arr[i].indexOf(prefix) !== 0) {
            prefix = prefix.slice(0, -1);
            if (!prefix) return "";
        }
    }
    return prefix;
}

console.log(longestCommonPrefix(strs));
*/

/*4
const strs = ["dog", "racecar", "car"];

function longestCommonPrefix(arr) {
    if (!arr.length) return "";
    let prefix = arr[0];
    for (let i = 1; i < arr.length; i++) {
        while (arr[i].indexOf(prefix) !== 0) {
            prefix = prefix.slice(0, -1);
            if (!prefix) return "";
        }
    }
    return prefix;
}

console.log(longestCommonPrefix(strs)); // Natija: ""
*/