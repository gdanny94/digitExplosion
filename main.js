function explode(s) {
  //given a string of nums
  //return string with repeated value givne the respective value.
  //"312" => "333122"
  //repeat said num
  
  let repeatedStr = s.split('').map(e => e.repeat(+e)).join('')
  
  
  
  return repeatedStr
}
console.log(explode("312"))//333122