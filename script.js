class Stack {
  constructor() { this.items = []; }
  push(item)  { this.items.push(item); }
  pop()       { return this.items.pop(); }
  peek()      { return this.items[this.items.length - 1]; }
  size()      { return this.items.length; }
  clear()     { this.items = []; }
}

function halfAdder(a, b) {
  return {
    sum:   a ^ b,   // XOR
    carry: a & b    // AND
  };
}

const truthTable = [];
for (let a = 0; a <= 1; a++) {
  for (let b = 0; b <= 1; b++) {
    const r = halfAdder(a, b);
    truthTable.push({ a: a, b: b, sum: r.sum, carry: r.carry });
  }
}

const btnA        = document.getElementById("btnA");
const btnB        = document.getElementById("btnB");
const sumOut      = document.getElementById("sumOut");
const carryOut    = document.getElementById("carryOut");
const equation    = document.getElementById("equation");
const tableBody   = document.getElementById("tableBody");
const historyList = document.getElementById("historyList");
const undoBtn     = document.getElementById("undoBtn");
const resetBtn    = document.getElementById("resetBtn");

const historyStack = new Stack();
let a = 0;
let b = 0;

function drawTable() {
  tableBody.innerHTML = "";
  truthTable.forEach(function (row) {
    const tr = document.createElement("tr");
    tr.id = "row-" + row.a + row.b;
    tr.innerHTML = "<td>" + row.a + "</td><td>" + row.b + "</td><td>" +
                   row.sum + "</td><td>" + row.carry + "</td>";
    tableBody.appendChild(tr);
  });
}

function showPop(element, value) {
  element.textContent = value;
  element.classList.remove("pop");
  void element.offsetWidth;
  element.classList.add("pop");
}

function drawHistory() {
  historyList.innerHTML = "";
  // newest (top of stack) first, show only the latest 4
  historyStack.items.slice().reverse().slice(0, 4).forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = "A=" + item.a + "  B=" + item.b +
                     "  →  S=" + item.sum + "  C=" + item.carry;
    historyList.appendChild(li);
  });
  undoBtn.disabled = historyStack.size() <= 1;
}

function showState() {
  const r = halfAdder(a, b);

  btnA.textContent = a;
  btnB.textContent = b;
  btnA.classList.toggle("on", a === 1);
  btnB.classList.toggle("on", b === 1);

  showPop(sumOut, r.sum);
  showPop(carryOut, r.carry);
  equation.textContent = a + " + " + b + " = " + r.carry + r.sum + " (binary)";

  truthTable.forEach(function (row) {
    document.getElementById("row-" + row.a + row.b)
      .classList.toggle("active", row.a === a && row.b === b);
  });
}

function saveState() {
  const r = halfAdder(a, b);
  historyStack.push({ a: a, b: b, sum: r.sum, carry: r.carry });
  drawHistory();
}

function toggleA() { a = a === 0 ? 1 : 0; showState(); saveState(); }
function toggleB() { b = b === 0 ? 1 : 0; showState(); saveState(); }

function undo() {
  if (historyStack.size() <= 1) return;
  historyStack.pop();                 // remove latest
  const previous = historyStack.peek();
  a = previous.a;
  b = previous.b;
  showState();
  drawHistory();
}

function reset() {
  a = 0;
  b = 0;
  historyStack.clear();
  showState();
  saveState();
}

btnA.addEventListener("click", toggleA);
btnB.addEventListener("click", toggleB);
undoBtn.addEventListener("click", undo);
resetBtn.addEventListener("click", reset);

drawTable();
reset();