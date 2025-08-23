const display = document.getElementById("display");

   function appendChar(char) {
  if (display.textContent === "0" && !isNaN(char)) {
   
    display.textContent = char;
  } else {
    display.textContent += char;
  }

 
  formatDisplay();
}

function formatDisplay() {

  let parts = display.textContent.split(/([+\-×÷%])/);

 
  parts = parts.map(part => {
    if (!isNaN(part) && part !== "" && part !== ".") {
      return Number(part).toLocaleString("en-US");
    }
    return part;
  });

  display.textContent = parts.join("");
}

function clearDisplay() {
  display.textContent = "0";
}

function deleteChar() {
  display.textContent = display.textContent.slice(0, -1) || "0";
  formatDisplay();
}

function calculate() {
  try {
    
    const expression = display.textContent
      .replace(/,/g, "")     
      .replace(/÷/g, "/")
      .replace(/×/g, "*");

    let result = eval(expression);

    
    display.textContent = Number(result).toLocaleString("en-US");
  } catch {
    display.textContent = "Error";
  }
}