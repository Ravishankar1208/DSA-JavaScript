/**
 * @param {string[]} words
 * @param {string} pref
 * @return {number}
 */
function countPrefixMatch(words, pref) {
    // Write your code here

    let count =0;
   

    for(let i =0; i<words.length; i++){

        if(words[i].slice(0, pref.length)===pref){
            count++
            
        }
    }

    return count
}

module.exports = { countPrefixMatch };
























/**
 * @param {string} str
 * @return {string}
 */
function capitalizeEnds(str) {
    // Write your code here

    let sp = str.split(" ")

    for(let i=0; i<sp.length; i++){
        
        let up = sp[i][0].toUpperCase()
        let mid = sp[i].slice(1, sp[i].length-1)
        let last = sp[i][sp[i].length-1].toUpperCase()
        let complete = up+mid+last;
        sp[i] = complete;
    }
   return sp.join(" ")
   
  
}

module.exports = { capitalizeEnds };













/**
 * @param {string} str
 * @return {void} - print ['a: 2', 'b: 1']
 */
function characterFrequency(str) {
    // Write your code here

     let arr = new Array(128).fill(0)

        for(let i=0;i<str.length; i++){

            if(str[i] === " ") {
             continue;
}

           let asy = str.charCodeAt(i)
           arr[asy]= arr[asy]+1


        }

        for(let i=0;i<arr.length; i++){

            if(arr[i]>0){

                console.log( (String.fromCharCode(i)+": "+arr[i]))
            }
        }
        
}

module.exports = { characterFrequency };























/**
 * Check if two strings are anagrams of each other.
 * @param {string} s1 - First string
 * @param {string} s2 - Second string
 * @return {boolean} - true if anagrams, false otherwise
 */
function isAnagram(s1, s2) {
    // Your code here

     let arr = new Array(128).fill(0)

        for(let i=0;i<s1.length; i++){

           let asy = s1.charCodeAt(i)
           arr[asy]= arr[asy]+1


        }

         for(let i=0;i<s2.length; i++){

           let asy = s2.charCodeAt(i)
           arr[asy]= arr[asy]-1


        }

        for(let i=0;i<arr.length; i++){

            if(arr[i]!=0){

                return false
            }
           
        }
         return true
        
}

module.exports = { isAnagram };


















function mostWordsFound(sentences) {
  // Write your logic here

  let max=0;
  for(let i=0; i<sentences.length; i++){
    let sp = sentences[i].split(" ")
    for(let j=0; j<sp.length; j++){

      let count = sp.length;

     if(count>max){
      max = count
     }
    }
  }
  return max
}

module.exports = { mostWordsFound };

















class Solution {
    sort(s) {
//write your code here

let sp = s.split(" ")


    sp = sp.sort();


return sp.join(" ");

}
}

module.exports = Solution;