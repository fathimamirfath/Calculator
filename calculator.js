let display = document.getElementById("display");

let buttons = document.querySelectorAll(".circle");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        let value = btn.innerText;

        if (value === "C") {
            display.value = display.value.slice(0, -1);
        }

        else if (value === "AC") {
            display.value = "";
        }

        else if (value === "=") {
            try {
                display.value = eval(
                    display.value.replace("x", "*")
                );
            } catch {
                display.value = "Error";
            }
        }

        else if (value === "") {
            return;
        }

        else {
            display.value += value;
        }
    });
});
