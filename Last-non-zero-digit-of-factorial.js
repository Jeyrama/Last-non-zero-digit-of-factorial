/*
Your task is to find the last non-zero digit of n!n!n! (factorial).
n!=1×2×3×⋯×nn! = 1 \times 2 \times 3 \times \dots \times nn!=1×2×3×⋯×n

Example:
  If n=12n = 12n=12, your function should return 666 since 12!=47900160012 != 479001\bold{6}0012!=479001600

Input:
  Non-negative integer n
  Range: 0 - 2.5E9

Output:
  Last non-zero digit of n!n!n!
Note:
  Calculating the whole factorial will timeout.
*/


// Solution

function lastDigit(n) {
  if (n < 10)
    return [ 1, 1, 2, 6, 4, 2, 2, 4, 2, 8 ][n];
  
  return (6 - 2 * ((n / 10 | 0) % 2)) 
       * lastDigit(n / 5 | 0) 
       * lastDigit(n % 10)
       % 10;
}

// or

let lastTen = [1, 1, 2, 6, 4, 2, 2, 4, 2, 8]
function lastDigit(n) {
    if (n < 10) { return lastTen[n] }
    return ((n / 10 | 0) & 1 ? 4 : 6) * lastDigit(n / 5 | 0) * lastDigit(n % 10) % 10
}