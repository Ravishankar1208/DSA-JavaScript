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