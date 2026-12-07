let arr1 = [1, 2, 3, 4, 5];
let arr2 = [2, 7, 8, 3, 10];
let commonElements = [];

let count = 0;

for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
        if (arr1[i] === arr2[j]) {
            count++;
            commonElements.push(arr1[i]);
        }
    }
}

console.log(count);
console.log(commonElements);