const secondArray = [5, 10, 15, 20, 'Ade', 30, 'Ola', 40, 45, 'Feyi', 50, 55, 30];


let sum = 0;

for (let i = 0; i< secondArray.length; i++){
    if (typeof secondArray[i] !== 'number') {
        continue;
    }
    sum += secondArray[i];
}

// console.log(Number('secondArray is a number'));
console.log(sum);



