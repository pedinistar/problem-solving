import { books } from "./books.js";

// 4.1
const [mainKeyword, ...rest] = books[0].keywords;
// console.log(mainKeyword);
// console.log(rest);

// 4.2
const { publisher: bookPublisher, ...restOfTheBook } = books[1];
console.log(bookPublisher);
console.log(restOfTheBook);

// 4.3
function printBookAuthorsCount(title, ...authors) {
  console.log(`"The book "${title}" has ${authors.length} authors"`);
}
printBookAuthorsCount("Algorithms", "Robert Sedgewick", "Kevin Wayne");
