/*============= Assignment 8 =============*/

/*============= Bonus Question =============*/

var romanToInt = function (s) {
  let romanMap = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    let cur_value = romanMap[s[i]];
    let next_value = romanMap[s[i + 1]];
    if (next_value && cur_value < next_value) {
      total -= cur_value;
    } else {
      total += cur_value;
    }
  }
  return total;
};

console.log(`Bonus Question Result: ` + romanToInt("LVIII"));

/*=======================================*/
