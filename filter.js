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

const removeDuplicate = (numbers) => {
    return numbers.filter((num, index) => {
        return numbers.indexOf(num) === index;
    });
}

const fivelongCharacters = (words) => {
    return words.filter((word)=> {
        return word.length > 5;
    });
}

const productPrice = (products, target) => {
    return products.filter((product)=> {
        return product.price < target;
    });
}

const numrange = (numbers, start, end) => {
    return numbers.filter((num) => {
        return num >= start && num <= end;
    });
}

const multipleconditions = (users, age) =>{
    return users.filter((user)=>{
        return user.age >= age && user.active === true;
    });
}

const exactlytwice = (numbers) => {
    return numbers.filter((num, index, arr)=>{
        return arr.filter(item => item === num) .length === 2 && arr.indexOf(num) === index;
        
    });
}
console.log();

