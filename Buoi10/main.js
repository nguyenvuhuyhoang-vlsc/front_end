//console.log("Xin chao ae lap trinh JavaScript");
//alert("welcome to JavaScript");
 //(in ra cac so tu 1 - 100)
// vong lap  ?
//for (let i = 1; i <= 100; i++) {
   // console.log(i);
//}

//(while in ra cac so chan tu 0 - 20)
// let i = 0;
// while (i <= 20) {
//     if (i % 2 === 0) 
//         console.log(i);
//         i += 2;
// }

// do while in ra cac so le tu 1 - 5)
//  let i = 1;
//  do {
//          console.log(i);
//     i++;
// } while (i <= 5);

// array
// let scorel = 69;
// let score2 = 53;
// let score3 = 71;
// let score4 = 45;

let score = [80, 75, 95, 30, 88];
let fruits = ["Apple", "Banana", "Orange", "Straw"];

// Arrow function
fruits.forEach(function(item){
    console.log(item);
});

fruits.forEach((item) => console.log(item));

//lap theo tuan tu
// for (let fruit of fruits) {
//     console.log(fruit);
// }

//lap theo chi so index
// for (let i = 0; i < score.length; i++) {
//     console.log(score[i]);
// }




// console.log(score[0]);
// console.log(score.length);
// console.log(score[score.length - 1]);
