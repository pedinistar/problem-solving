import { books } from "./books.js";

// 3.1
let bookAuthors = [...books[0].author, ...books[1].author];
console.log(bookAuthors);

// 3.2
function spellWord(str) {
  console.log(...str);
}
spellWord("JavaScript");
