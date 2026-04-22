let display = document.getElementById("display");

// sabhi buttons select karo
let buttons = document.querySelectorAll("input[type='button']");

let currentInput = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.value;

        // CLEAR button
        if (value === "c") {
            currentInput = "";
            display.value = "";
        }
        // EQUAL button
        else if (value === "=") {
            try {
                currentInput = eval(currentInput); // calculation
                display.value = currentInput;
            } catch {
                display.value = "Error";
                currentInput = "";
            }
        }
        // NORMAL BUTTON (0-9, +, -, *, /, .)
        else {
            currentInput += value;
            display.value = currentInput;
        }
    });
});
 

