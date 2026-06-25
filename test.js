const fs = require('fs');
const { JSDOM } = require('jsdom');

const html = fs.readFileSync('index.html', 'utf8');

const dom = new JSDOM(html, {
  runScripts: "dangerously",
  resources: "usable"
});

// Mock motion
dom.window.Motion = {
    animate: () => {},
    spring: () => {},
    stagger: () => {}
};

dom.window.addEventListener("load", () => {
  setTimeout(() => {
      try {
          console.log("Window loaded. Triggering startTest('easy')...");
          dom.window.startTest('easy');
          console.log("startTest finished without throwing!");
          console.log("q-total is:", dom.window.document.getElementById('q-total').innerText);
      } catch (err) {
          console.error("Caught error:", err.message);
          console.error(err.stack);
      }
  }, 1000);
});
