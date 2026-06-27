// // multiplication table

// // for(let i = 1; i <= 12; i++){
// //     for(let q = 1; q <= 12; q++){
// //         console.log(`${i} x ${q} = ${i * q}`);
// //     }
// // }

// for (let i = 1; i <=100; i++){
//     console.log(`${i}`)
// };

// // factorial
// let number = Number(prompt("Enter a number"));

// function Factorial(num) {
//     let factorial = 1;

//     for (let i = 1; i <= num; i++) {
//         factorial *= i;
//     }

//     return factorial;
// }

// console.log(`The factorial of ${number} is ${Factorial(number)}`);


// minutes converter
// const Minutes = Number(prompt("Enter number in minutes"))
// const seconds = Minutes * 60;

// console.log(`The conversion of ${Minutes} minutes to Seconds is ${seconds}`);


// // return next number
// let number = Number(prompt("Enter number"))

// function NextNumber(num){
//      return num + 1;
// }

// console.log(`  next number is ${NextNumber(number)} `);

// // area of a trangle
// let base = Number(prompt("Enter the base"));
// let height = Number(prompt("Enter the height"));
// let areaOfTrangle = (base * height)/2;
// console.log(`the area = ${areaOfTrangle}`);


// // age to days
// let num = Number(prompt('enter your age'));
// function ageToDays(age) {
//     return age * 365;
// }
// console.log(`your age in days is = ${ageToDays(num)}`);

// // Get first element in an arrray

// const array = ["dog","bus","kill"];
// function GetFirstElement(arr){
//     return arr[0];
// }
// console.log(`first element is ${GetFirstElement(array)}`);

// // convert hours to sec
// let hours = Number(prompt('Enter hours'));

// function hoursToSeconds(hour){
//     return hour * 3600;
// }

// console.log(`${hours} hours = ${hoursToSeconds(hours)} seconds`);

// // 

let classList = [
"israel",
"tomisin",
"Abdulsallam",
"tomisin",
"fabian",
"fred",
"martins",
"rupert",
"eze establish",
"basit"
];

function longestName(names){
    return names.reduce((current, longest) => {
        if (current.length < longest.length){
            return longest;
        }else{
            return current;
        };
    });
};

console.log(longestName(classList));