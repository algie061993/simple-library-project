const addBookBtn = document.getElementById("add-book-btn");
const openModal = document.getElementById("book-modal");
const closeModal = document.getElementById("close-modal");
const bookForm = document.getElementById("book-form");
const myLibrary = [];

function Book(id, title, author, pages, read) {
  this.id = id;
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

function idGenerator() {
  return crypto.randomUUID();
}

function addBookToLibrary(id, title, author, pages, read) {
  const newBook = new Book(id, title, author, pages, read);
  myLibrary.push(newBook);
}

function resetInputFields() {
  document.getElementById("title").value = "";
  document.getElementById("author").value = "";
  document.getElementById("pages").value = "";
  document.getElementById("read").checked = false;
}

function removeBookFromLibrary(id) {
  const bookIndex = myLibrary.findIndex((book) => book.id === id);
  if (bookIndex !== -1) {
    myLibrary.splice(bookIndex, 1);
    showBooks();
  }
}

function showBooks() {
  const bookContainer = document.getElementById("book-container");
  bookContainer.innerHTML = "";
  myLibrary.forEach((book) => {
    const bookElement = document.createElement("div");
    bookElement.classList.add("book");

    bookElement.innerHTML = `
      <h3>${book.title}</h3>
      <p>Author: ${book.author}</p>
      <p>Pages: ${book.pages}</p>
      <p>Status: ${book.read ? "Read" : "Not Read"}</p>
      <button onclick="removeBookFromLibrary('${book.id}')">Remove</button>
    `;

    bookContainer.appendChild(bookElement);
  });
}

addBookBtn.addEventListener("click", () => {
  openModal.showModal();
});

closeModal.addEventListener("click", () => {
  openModal.close();
});

bookForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const read = document.getElementById("read").checked;
  const id = idGenerator();
  addBookToLibrary(id, title, author, pages, read);
  resetInputFields();
  showBooks();
  openModal.close();
});
