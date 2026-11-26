// DUA_ROLLNO(821506)
// ==================================

// Task 
const product = ["Nike Shoes", 4500, "Black", "Available"];
const [productName, productPrice, productColor, availability] = product;

console.log("Product Details");
console.log("Product Name:", productName);
console.log("Price:", productPrice);
console.log("Color:", productColor);
console.log("Availability:", availability);


const order = ["Ali", "Pizza", 2, 1500, "Cash"];
const [customerName, foodItem, ...orderDetails] = order;
const [quantity, price, paymentMethod] = orderDetails;

console.log("Restaurant Order");
console.log("Customer:", customerName);
console.log("Food:", foodItem);
console.log("Quantity:", quantity);
console.log("Price:", price);
console.log("Payment:", paymentMethod);


let weather = ["Karachi", 32, "Sunny", 65];
let [city, temperature, condition, humidity] = weather;

[temperature, humidity] = [humidity, temperature];

console.log(" Weather Information");
console.log("City:", city);
console.log("Temperature after swap:", temperature);
console.log("Condition:", condition);
console.log("Humidity after swap:", humidity);

// Task
const user = {
    namee: "Dua",
    email: "duakhan3804@gmail.com",
    age: 23,
    city: "Karachi",
    profession: "Frontend_Developer"
};

const { namee, email, profession: jobTitle } = user;
console.log("User Profile");
console.log("Namee:", namee);
console.log("Email:", email);
console.log("Job Title:", jobTitle);


const customer = {
    name: "Dua",
    address: {
        city: "Karachi",
        area: "korangi",
        postalCode: 75300
    },
    payment: {
        method: "Cash on Delivery",
        statuss: "Pending"
    }
};

const {
    name: checkoutName,
    address: { city: checkoutCity, area },
    payment: { method, statuss }
} = customer;

console.log("Checkout Summary");
console.log("Customer:", checkoutName);
console.log("City:", checkoutCity);
console.log("Area:", area);
console.log("Payment Method:", method);
console.log("Payment Status:", statuss);


// Task

let employee = {
    employeeName: "Dua",
    designation: "Mern_Stack_developer",
    salary: 80000
};

let {
    employeeName: employeeFullName,
    designation: employeeJobTitle,
    salary,
    department = "developemnt"
} = employee;

console.log("Employee Profile");
console.log("Name:", employeeFullName);
console.log("Job Title:", employeeJobTitle);
console.log("Salary:", salary);
console.log("Department:", department);



// Task

function placeOrder(foodName, callback) {
    console.log(" Food Delivery");
    callback(foodName);
}

function orderMessage(foodName) {
    console.log("Your " + foodName + " order has been placed successfully!");
}
placeOrder("Pizza", orderMessage);


function processPayment(amount, callback) {
    if (amount > 0) {
        callback("Payment of Rs. " + amount + " was successful.");
    } else {
        callback("Payment failed. Please enter a valid amount.");
    }
}
console.log("Payment_Processing");
processPayment(2500, function(message) {
    console.log(message);
});


// Task

function calculateResult(studentName, marks, callback) {
    let result;

    if (marks >= 50) {
        result = "Passed";
    } else {
        result = "Failed";
    }

    callback(studentName, result, marks);
}

console.log("Student_Result");

calculateResult("Rimsha", 75, function(name, result, marks) {
    console.log(name + " got " + marks + " marks and has " + result + ".");
});

// Task 

const prices = [1000, 2500, 4000, 5000, 8000];

const discountedPrices = prices.map(function(price) {
    return price - (price * 10 / 100);
});

console.log("Discounted Prices");
console.log("Original Prices:", prices);
console.log("Discounted Prices:", discountedPrices);


// Task 
const candidates = [
    { name: "dua", experience: 1 },
    { name: "Sara", experience: 3 },
    { name: "Ahmed", experience: 5 },
    { name: "Zara", experience: 2 },
    { name: "Rimsha", experience: 4 }
];

const eligibleCandidates = candidates.filter(function(candidate) {
    return candidate.experience >= 3;
});

console.log("eligibleCandidates");
console.log("Total Shortlisted:", eligibleCandidates.length);


// Task
const cart = [
    { product: "Shoes", price: 3000, quantity: 2 },
    { product: "Kurti", price: 1500, quantity: 3 },
    { product: "Watch", price: 5000, quantity: 1 }
];

const subtotals = cart.map(function(item) {
    return {
        product: item.product,
        subtotal: item.price * item.quantity
    };
});

const finalTotal = subtotals.reduce(function(total, item) {
    return total + item.subtotal;
}, 0);

console.log("Shopping Cart Bill");

subtotals.forEach(function(item) {
    console.log(item.product + " Subtotal: Rs. " + item.subtotal);
});

console.log("Final Cart Total: Rs. " + finalTotal);
