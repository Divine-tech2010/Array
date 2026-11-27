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

const greaterthan = (arr, target) => {
    return arr.filter((value) =>{
        return value > target;
    });
}

// Return only the strings that are not empty.

const emptyString = (words) => {
    return words.filter((words) => {
        return words!== "";
    });
}

const studentPass = (students, target) => {
    return students.filter((student) =>{
        return student.score >= target;
    });
}

console.log(studentPass([{name: "John", score: 45}, {name: "Mary", score: 78}, {name: "David", score: 50}, {name: "Sarah", score: 32}, {name: "Peter", score: 90}], 50));

