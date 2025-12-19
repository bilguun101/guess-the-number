// create
const box = document.createElement("div");
const text_box = document.createElement("div");
text_box.innerText = "Guess the number between 1 and 100";

const text_box1 = document.createElement("div");
text_box1.innerText = "";

const guess_counter_text = document.createElement("div");
guess_counter_text.innerText = "Guesses: ";

const number = document.createElement("input");
const button = document.createElement("button");
button.innerText = "Guess";

// style
box.classList.add("box");
text_box.classList.add("text_box");
text_box1.classList.add("text_box1");
number.classList.add("number");
guess_counter_text.classList.add("guess");
button.classList.add("button1");

// random number
const true_number = Math.floor(Math.random() * 100) + 1;

// counter
let guess_counter = 0;

// function
function action() {
    const inputNumber = +number.value;

    if (isNaN(inputNumber) || inputNumber < 1 || inputNumber > 100) {
        text_box1.innerText = "Please enter a number between 1 and 100";
        return;
    }
    guess_counter++;
    guess_counter_text.innerText = `Guesses: ${guess_counter}`;

    if (true_number > inputNumber) {
        text_box1.innerText = `The number is greater than ${inputNumber}`;
    } else if (true_number < inputNumber) {
        text_box1.innerText = `The number is lower than ${inputNumber}`;
    } else {
        text_box1.innerText = "🎉 You guessed it!";
    }
}

// event listener
button.onclick = action;

// append
box.appendChild(text_box);
box.appendChild(text_box1);
box.appendChild(guess_counter_text);
box.appendChild(number);
box.appendChild(button);
document.body.appendChild(box);
