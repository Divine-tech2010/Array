const displaydivisibleby3and5 = (arr) => {
    return arr.filter((value) => {
        return value%3 === 0 && value%5 === 0; 
    });
};

console.log(displaydivisibleby3and5([1,15,30,45,2,5]));

