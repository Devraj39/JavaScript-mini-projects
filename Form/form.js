const name = document.querySelector("#name");
const form = document.querySelector("form");
const password = document.querySelector("#password");

let allowed = "qwertyuiopasdfghjklzxcvbnm";
let cap = "QWERTYUIOPASDFGHJKLZXCVBNM"
let num = "1234567890";
let spc = "!@#$%^&*"
let len_flag = 0;
let num_flag = 0;
let cap_flag = 0;
let ch_flag  = 0;
form.addEventListener("submit",function(dets){
    dets.preventDefault();
    cap_flag = 0;
    num_flag = 0
    ch_flag = 0;
    if(name.value.length <= 2){
        document.querySelector("#hide").style.display = "initial";
        document.querySelector("#hide").style.color = "red";
        document.querySelector("#name").style.border = "3px solid red";
    }
    else  document.querySelector("#hide").style.color = "green";
    //length
    if(password.value.length<=7){
        document.querySelector("#password").style.border = "3px solid red";
        document.querySelector("#pass_block").style.display = "initial";
        document.querySelector("#pass_block").style.color = "red";
        len_flag = 0;
    }
    if(password.value.length>7){
        document.querySelector("#len").style.color  = "green";
        len_flag = 1;
    }    

    for (let ch of password.value) {

        if (cap.includes(ch)) cap_flag = 1;

        if (num.includes(ch)) num_flag = 1;

        if (spc.includes(ch)) ch_flag = 1;
    }

    // CAPITAL RESULT
    document.querySelector("#capital").style.color =
        cap_flag ? "green" : "red";

    // NUMBER RESULT
    document.querySelector("#num").style.color =
        num_flag ? "green" : "red";

    // SPECIAL CHAR RESULT
    document.querySelector("#ch").style.color =
        ch_flag ? "green" : "red";

    document.querySelector("#len").style.color =
        len_flag ? "green" : "red";
});
 