import { books } from "./books.js";

// 5.1
function hasExamplesInJava(obj) {
  return obj.programmingLanguage === "Java" || "no data available";
}

console.log(hasExamplesInJava(books[0]));

// 5.2
books.forEach((book) => {
  book.onlineContent && console.log(`"${book.title}" provides online content`);
});
