let scrollRevealOption = {
    distance: "15px",
    duration: 500,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 500,
});
let remainingWord = document.querySelector(".remainingWord");
let totalWord = document.querySelector(".totalWord");
let textInp = document.querySelector(".textInp");
let Totalword = 0;
let num = 100;
textInp.addEventListener("input",()=>{
let input = textInp.value;
Totalword++;
num--;
totalWord.innerHTML = `Total Word = ${Totalword}`;
remainingWord.innerHTML = `Remaining Word = ${num}`;
});