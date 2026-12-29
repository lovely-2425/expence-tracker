const form = document.querySelector("#form");
const list = document.querySelector("#list");
const filter = document.querySelector("#filter");

let transactions = JSON.parse(localStorage.getItem("transactions")) ?? [];

const save = () =>
  localStorage.setItem("transactions", JSON.stringify(transactions));

// TODO 1: return an error message, or "" if the data is valid.
// Check: no empty fields, and amount is greater than 0.
const validate = (data) => {
  return "";
};

// TODO 2: clear the list, then create one <li> per transaction that matches
// the filter. Use createElement and textContent, and add a delete button
// with data-id. Show #empty only when there is nothing to list.
const renderList = () => {};

// TODO 3: use filter() and reduce() to update income, expenses and balance.
const renderSummary = () => {};

const render = () => {
  renderList();
  renderSummary();
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  // TODO 4: read the inputs (Number() for amount), validate, show any error.
  // If valid: push { id: Date.now(), ... }, save(), form.reset(), render().
});

// TODO 5: one click listener on the list. Find the button's data-id,
// filter that transaction out, save() and render().

filter.addEventListener("change", render);
render();
