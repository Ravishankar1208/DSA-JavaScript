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









