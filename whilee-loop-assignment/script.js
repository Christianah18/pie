const averageScores = [70, 80, 60, 90, 50, 75];
let sum = 0;
for (let i = 0; i < averageScores.length; i++) {
    sum += averageScores[i];

}
let average = sum / averageScores.length;
console.log("averageScores:", average);

// using while loop
let averageScore = [60, 90, 80, 70, 99, 70];
let total = 0;
let i = 0;

while (i < averageScore.length) {
    total += averageScore[i];
    i++;

}
let score = total / averageScore.length;
console.log('averageScorce:', score);




for (let num = 2; num <= 100; num++) {
    let Prime = true;
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            Prime = false;
            break;
        }
    }

    if (Prime) {
        console.log(num + '  it is a prime number');
        
    }


}

let a = 0;
let b = 0;
for (let i =1; i<= 100; i++){
    if (i % 6 === 0){
        a += i;
        b++;
    }
}
let averageResult = a / b;
// document.getElementById('averageResult').innerHTML = "average:" + average;
console.log("averageResult",average)




