
const topMovies = ["movie name","2nd name"];


const hobbies = new Array ("soccer","hanging out with friends","music");
const luckyNumbers = new Array (12, 9);


const cars = ["Saab","volvo","Toyota"];
let myNewCar = cars[2];

const fortune = ["yes","no","maybe","ask again"];
console.log(fortune[2]);

fortune[0] = "absolutely";
fortune[1] = "Never";
fortune[2] = "Perhaps";
fortune[3] = "Ohio impressed couldn't understand";
console.log(fortune[0]);
console.log(fortune[1]);
console.log(fortune[2]);
console.log(fortune[3]);

const superLong = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
let length = superLong.length;
console.log(superLong.length); // will print 4
superLong[superLong.length-1] = 100000;


console.log(fortune[fortune.length-1]);

fortune.push("sometimes");
console.log(fortune[fortune.length-1]);
fortune.pop();
console.log(fortune[fortune.length-1]);

function printFirstAndThird (arr){
console.log(arr[0]);

console.log(arr[2]);


}