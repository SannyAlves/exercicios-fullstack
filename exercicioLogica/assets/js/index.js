let n = 40;
let n1 = 5;

function maior (num1, num2){
    return Math.max(num1, num2);
}

let numeroMaior = maior(n, n1);
console.log(`O maior numero é: ${numeroMaior}`);
 
//outra forma de fazer
const max2 = (x,y) => x > y ? x : y;
console.log(max2(10,5));


