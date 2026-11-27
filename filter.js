const displaydivisibleby3and5 = (arr) => {
    return arr.filter((value) => {
        return value%3 === 0 && value%5 === 0; 
    });
};

const firstLast6 = (arr) => {
    return arr.filter((value, index) => {
        return index === 0 && value === 6 || index === arr.length -1 && value === 6;
    });
};

const samefirstLast = (arr) => {
    return arr.filter((value, index) => {
        return arr.length > 1 && (index === 0 || index === arr.length -1) && arr[0] === arr[arr.length -1];
    });
};

// Given an array of numbers, return only the even numbers. 
const evenNumbers = (arr) => {
    return arr.filter((value) => {
        return value%2 === 0;
    });
};

// Return only the numbers greater than 50.

const greaterthan50 = (arr, target) => {
    return arr.filter((value) =>{
        return value > target;
    });
}


console.log(greaterthan50([3,15,30,45,2,3], 10));

