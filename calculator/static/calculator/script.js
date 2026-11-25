
// Get the calculator display
let display = document.getElementById("display");

// Get all calculator buttons
let buttons = document.querySelectorAll("button");

// Add click event to every button
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let value = button.innerText;

        if (value === "C") {

            // Clear the display
            display.value = "";

        } 
        else if (value === "DEL") {

            // Delete the last character
            display.value = display.value.slice(0, -1);

        }
        else if (value === "=") {

            // Calculate the result
            try {
                let expression = display.value.replace(/×/g, "*").replace(/÷/g, "/");

                if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
                    throw new Error("Invalid expression");
                }

                let result = Function('"use strict"; return (' + expression + ')')();

                if (!Number.isFinite(result)) {
                    throw new Error("Invalid calculation");
                }

                display.value = result;

            } 
            catch {
                display.value = "Error";
            }

        }
        else {

            // Add the clicked button value
            if (display.value === "Error") {
                display.value = "";
            }

            display.value += value;

        }

    });

});
