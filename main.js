
let question;
let answer;


let choice = Number(prompt('Welcome to the Quiz Game! Choose a topic:\n1. strings\n2. variable\n3. math'));

switch (choice) {
    case 1:
        question = prompt("რა არის typeof(5)?");
        answer = question.toLowerCase();
        if (answer === "number") {
            alert("სწორია!");
        } else {
            alert("სამწუხაროდ ვერ გამოიცანით");
        }
        break;

    case 2:
        question = prompt("შეიძლება თუ არა let-ის რედეკლალირება?");
        answer = question.toLowerCase();
        if (answer === "yes") {
            alert("სწორია!");
        } else {
            alert("სამწუხაროდ ვერ გამოიცანით");
        }
        break;

    case 3:
        question = prompt("რას აბრუნებს console.log(Math.floor(2.1))");
        answer = question.toLowerCase();
        if (answer === "ori") {
            alert("სწორია!");
        } else {
            alert("სამწუხაროდ ვერ გამოიცანით");
        }
        break;

    default:
        alert("გთხოვთ აირჩიოთ ციფრი 1-დან 3-მდე.");
}