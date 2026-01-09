// LOOPS

// 1
// let num= 0

// for(let i=1; i<=10;i++){
//     num =num+1
//     console.log(num);
// }

// 2
// 
// for(let i=10; i>=1; i--){
//    console.log(i);
// }

// 3
// for(let i =1; i<=20;i++){
//     if(i %2===0){
//         console.log(i);

//     }
// }

// 4
// let table=5
// for(let i=1; i<=10;i++){
//     console.log(`${table} * ${i} = ${table*i} `);

// }

// 5
// let sum = 0
// for (let i = 1; i <= 100; i++) {

//     sum += i


// }
// console.log(sum);

// 6
//  let num = 44
//  let isPrime = true

//  if(num <=1){
//     isPrime = false
//  }else{
//     for(let i = 2; i <num ; i++){
//         if(num % i ===0){
//             isPrime = false
//             break;
//         }
//     }
//  }
//  console.log(isPrime? "prime num": "not prime num");

// 8


// for (let i = 1; i <= 20; i++) {
//     

//     if (i === 7) {
//         // console.log(i);
//         break;
//     } 
// console.log(i);
// }

// 7
// let num = 444
// let sum = 0

// while (num > 0) {
//     let lastDigit = num % 10
//     sum += lastDigit
//     num = Math.floor(num / 10)
// }
// console.log(sum);

// 9
// for (let i = 1; i <= 10; i++) {

//     if (i === 5) {
//         continue

//     }
//     console.log(i);
// }

// 10
// let star = "*"
// let val = ""
// for(let i = 1; i <= 5;i++){
//     val += star
//     console.log(val);
    
// }

for(let i=1; i <=20; i++){
    if(i %2 !==0){
        console.log(i);
        
    }

}

// 12
let num = 1234

while(num>0){
    let digit = num %10
    Math.floor(num/10)


}
