
//Question Number 1🥰

function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

greet("Ali", function () {
    console.log("Welcome to JavaScript!");
});
//Question Number 2🥰

function calculate(num1, num2, callback) {
    let result = num1 + num2;
    callback(result);
}

calculate(10, 20, function (result) {
    console.log(result);
});

//Question Number 3🥰

function checkNumber(num, callback) {
    if (num % 2 === 0) {
        callback("Even Number");
    }
}

checkNumber(8, function (message) {
    console.log(message);
});

//Question Number 4🥰

function multiply(num1, num2, callback) {
    let result = num1 * num2;
    callback(result);
}

multiply(5, 4, function (result) {
    console.log(result);
});

//Question Number 5🥰

const numbers = [10, 20, 30, 40, 50];

function showNumbers(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
        callback(arr[i]);
    }
}

showNumbers(numbers, function (value) {
    console.log(value);
});

//Question Number 6🥰

function checkMarks(marks, callback) {
    if (marks >= 50) {
        callback("Pass");
    } else {
        callback("Fail");
    }
}

checkMarks(75, function (message) {
    console.log(message);
});

//Question Number 7🥰
function convertText(text, callback) {
    let result = text.toUpperCase();
    callback(result);
}

convertText("hello javascript", function (value) {
    console.log(value);
});

//Question Number 8🥰

const arr = [5, 10, 15, 20];

function calculateSum(numbers, callback) {

    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }

    callback(sum);
}

calculateSum(arr, function (result) {
    console.log(result);
});

//Question Number 9🥰

function calculateDiscount(price, callback) {

    let discount = price * 10 / 100;

    let finalPrice = price - discount;

    callback(finalPrice);
}

calculateDiscount(1000, function (result) {
    console.log(result);
});

//Question Number 10🥰

const numbers1 = [12, 7, 24, 9, 30, 5, 18];

function filterNumbers(arr, callback) {

    let result = [];

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] > 10) {
            result.push(arr[i]);
        }

    }

    callback(result);
}

filterNumbers(numbers, function (value) {
    console.log(value);
});

//promise changing 🤞

//Question Number 1

let myPromise1 = new Promise(function (resolve, reject) {

    resolve("Promise Resolved Successfully!");

});

myPromise1.then(function (result) {

    console.log(result);

});
//Question Number 2🥰

let myPromise = new Promise(function (resolve, reject) {

    resolve("Data Received");

});

myPromise.then(function (result) {

    console.log(result);

});
//Question Number 3🥰

let myPromise2 = new Promise(function (resolve, reject) {

    reject("Something Went Wrong!");

});

myPromise2.catch(function (error) {

    console.log(error);

});
// Question Number 4🥰

function checkNumber(num) {

    return new Promise(function (resolve, reject) {

        if (num % 2 === 0) {
            resolve("Even Number");
        } else {
            reject("Odd Number");
        }

    });

}

checkNumber(8)
    .then(function (result) {
        console.log(result);
    })
    .catch(function (error) {
        console.log(error);
    });
// Question Number 5🥰

function checkMarks(marks) {
    return new Promise(function (resolve, reject) {

        if (marks >= 50) {
            resolve("Pass");
        } else {
            reject("Fail");
        }

    });
}

checkMarks(75)
    .then(function (result) {
        console.log(result);
    })
    .catch(function (error) {
        console.log(error);
    });
// Question Number 6🥰

function login(username, password) {

    return new Promise(function (resolve, reject) {

        if (username === "admin" && password === "12345") {
            resolve("Login Successful");
        } else {
            reject("Invalid Username or Password");
        }

    });

}

login("admin", "12345")
    .then(function (result) {
        console.log(result);
    })
    .catch(function (error) {
        console.log(error);
    });
// Question Number 7🥰

function checkPayment(amount) {

    return new Promise(function (resolve, reject) {

        if (amount >= 1000) {
            resolve("Payment Successful");
        } else {
            reject("Payment Failed");
        }

    });

}

checkPayment(1500)
    .then(function (result) {
        console.log(result);
    })
    .catch(function (error) {
        console.log(error);
    });
// Question Number 8🥰

let myPromise4 = new Promise(function (resolve, reject) {

    setTimeout(function () {
        resolve("Hello JavaScript!");
    }, 2000);

});

myPromise4.then(function (result) {
    console.log(result);
});
//Question Number 9🥰

let myPromise5 = new Promise(function (resolve, reject) {
    resolve(10);
});

myPromise5
    .then(function (result) {
        return result * 2;
    })
    .then(function (result) {
        return result + 5;
    })
    .then(function (result) {
        console.log(result);
    });
//Question Number 10🥰

function getMessage() {
    return new Promise(function (resolve, reject) {
        resolve("Welcome to JavaScript");
    });
}

async function showMessage() {
    let result = await getMessage();

    console.log(result);
}

showMessage();