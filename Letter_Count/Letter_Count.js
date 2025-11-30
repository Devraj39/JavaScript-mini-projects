const box = document.querySelector('#text-box');
const count = document.querySelector('#count');

let allowed = 'qwertyuioplkjhgfdsazxcvbnm1234567890,<>;://?!@#$%^&*(){}{}';
let excludeFromCount = '.';
box.addEventListener("input", function () {

    // filter only allowed characters
    let filtered = "";
    let length = 0;
    for (let ch of box.value.toLowerCase()) {
        if (allowed.includes(ch) || ch===excludeFromCount) {
            filtered += ch;
            if (ch !== excludeFromCount) {
                length++;        // count only allowed characters, not '.'
            }
        }
    }

    box.value = filtered;       

    count.innerText = length;

    if (length < 50) {
        count.style.color = "black";
    } else if (length >= 50 && length < 90) {
        count.style.color = "orange";
    } else if (length >= 90 && length <= 100) {
        count.style.color = "red";
    } else if (length > 100) {
        alert("You Have exceeded the word limit");
    }
});
