window.onload = function () {
  let display = document.getElementById('display');

  window.appendValue = function (value) {
    if (display.innerText === '0') {
      display.innerText = value;
    } else {
      display.innerText += value;
    }
  };

  window.clearDisplay = function () {
    display.innerText = '0';
  };

  window.deleteLast = function () {
    if (display.innerText.length > 1) {
      display.innerText = display.innerText.slice(0, -1);
    } else {
      display.innerText = '0';
    }
  };

  window.calculateResult = function () {
    try {
      display.innerText = eval(display.innerText.replace(/÷/g, '/').replace(/×/g, '*'));
    } catch {
      display.innerText = 'Error';
    }
  };
};

