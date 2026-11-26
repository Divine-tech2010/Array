const displaydivisibleby3and5 = (arr) => {
    return arr.filter((value) => {
        return value%3 === 0 && value%5 === 0; 
    });
};

const firstLast6 = (arr) => {
    return arr.filter((value, index) => {
        return index === 0 && value === 6 || index === arr.length -1 && value === 6;
    });
}



console.log(firstLast6([6,15,30,45,2,1]));

