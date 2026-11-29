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













