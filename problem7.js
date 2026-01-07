function findEvens(arr) {
    return arr.filter(num => num % 2 === 0);
}
console.log("[1, 2, 3, 4, 5, 6]:", findEvens([1, 2, 3, 4, 5, 6]));