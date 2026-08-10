import { books } from "./books.js";

// 2.1
const { title, author, ISBN } = books[0];
console.log(title, author, ISBN);

// 2.2
const { keyword: tags } = books[0];

// 2.3
const { language, programmingLanguage = "unknown" } = books[6];

// 2.4
let bookTitle = "unknown";
let bookAuthor = "unknown";
({ title: bookTitle, author: bookAuthor } = books[0]);

// 2.5
let {
  thirdParty: {
    goodreads: { rating: bookRating },
  },
} = books[0];

// 2.6

function printBookInfo({ title, author, year = "unknown" }) {
  console.log(`"${title} by ${author}, ${year}"`);
}

printBookInfo({
  title: "Algorithms",
  author: "Robert Sedgewick",
  year: "2011",
});

printBookInfo({ title: "Algorithms", author: "Robert Sedgewick" });
