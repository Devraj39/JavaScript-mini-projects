const form = document.querySelector(".form");
const name = document.querySelector("#name");
const age = document.querySelector("#age");
const country = document.querySelector("#country");
const btn = document.querySelector("#btn");
const box = document.querySelector("#ser-box");
const ser = document.querySelector("#ser");
const output = document.querySelector(".outpost");
const name1 = document.querySelector("#name1");
const age1 = document.querySelector("#age1");
const country1 = document.querySelector("#country1");

btn.addEventListener("click",fetch);

function fetch(){
    const show1 = name.value;
    const show2 = age.value;
    const show3 = country.value;

    name1.appendChild(show2);
}
