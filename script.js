import { IntJS } from "./IntJS.js";

function addToCalculator(element) {
   const doc = document.querySelector("#input-text");
   const docContent = doc.textContent;
   if (docContent === "0" || docContent.toLowerCase().includes("erro! divisão por zero.") || docContent.toLowerCase().includes("erro desconhecido")) {
    doc.innerText = element;
    return;
   };
   doc.innerText = `${docContent}${element}`;
};

function equalCalculator() {
   const doc = document.querySelector("#input-text");
   const docContent = doc.textContent;
   if (docContent.includes("/ 0") || docContent.includes("÷ 0")) {
    doc.innerText = "Erro! Divisão por zero.";
    return;
   };
   let response = IntJS.complexcalc(docContent);
   if (String(response).toLowerCase().includes("undefined")) {
    response = "Erro desconhecido.";
   };
   doc.innerText = response;
};

function clearCalculator() {
   const doc = document.querySelector("#input-text");
   doc.innerText = "0";
};

function clear1DigitCalculator() {
   const doc = document.querySelector("#input-text");
   const docContent = doc.textContent;
   if (docContent.length <= 1) {
     doc.innerText = "0";
   } else {
     doc.innerText = docContent.slice(0, -1);
   };
};

function openRecentCalculations() {
   
};

window.onload = () => {
   document.querySelectorAll(".btn").forEach(button => {
    if (button.classList.contains("delete")) {
      button.onclick = () => {
        clearCalculator();
      };
    } else if (button.classList.contains("delete-1-digit")) {
      button.onclick = () => {
        clear1DigitCalculator();
      };
    } else if (button.classList.contains("recent-calculations")) {
      button.onclick = () => {
        openRecentCalculations();
      };
    } else if (button.classList.contains("equal")) {
      button.onclick = () => {
        equalCalculator();
      };
    } else if (button.textContent === ".") {
      button.onclick = () => {
        addToCalculator(button.textContent);
      };
    } else if (button.classList.contains("op")) {
      button.onclick = () => {
        addToCalculator(` ${button.textContent} `);
      };
    } else {
      button.onclick = () => {
        addToCalculator(button.textContent);
      };
    }
   });
};