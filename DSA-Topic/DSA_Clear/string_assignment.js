// helper.js (template)
function countAsterisks(s) {
  // Write your logic here

  let count = 0;
  let inside = false

  for(i=0;i<s.length; i++){

    if(s[i]==='|'){
      inside = !inside
    }
    else if(s[i]==='*' && inside === false){

      count++
    }


  }

  return count
}

module.exports = { countAsterisks };









class Solution {
  /**
   * @param {string} s
   * @param {string} letter
   * @returns {number}
   */
  percentageLetter(s, letter) {
    // Write your code here

    let count = 0 ;

    for(let i=0; i<s.length ; i++){

      if(s[i]=== letter){
        count++
      }

    }

      let per = (count/s.length)*100

      return Math.floor(per)

  }
}

module.exports = { Solution };




















// helper.js (template)
function checkString(s) {
  // Write your code here


  let foundb = false
  for(let i=0; i<s.length ; i++){

    if(s[i]=== 'b' ){
      foundb = !foundb
    }

    else if(s[i]==='a' && foundb === true){

      return false
    }
  }
  return true
}

module.exports = { checkString };























