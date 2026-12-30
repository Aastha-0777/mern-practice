import { useState } from "react";
import { BooksList } from "./BooksList"
import { CreateBook } from "./CreateBook";

export const Books = () => {
  
    const [bookList, setBookList] = useState([
  {
    id: 1,
    name: "The Power of Your Subconscious Mind",
    price: 199,
    author: "Joseph Murphy"
  },
  {
    id: 2,
    name: "The 48 Laws of Power",
    price: 599,
    author: "Robert Greene"
  },
  {
    id: 3,
    name: "The Laws of Human Nature",
    price: 699,
    author: "Robert Greene"
  },
  {
    id: 4,
    name: "Think and Grow Rich",
    price: 175,
    author: "Napoleon Hill"
  },
  {
    id: 5,
    name: "Influence: The Psychology of Persuasion",
    price: 499,
    author: "Robert B. Cialdini"
  },
  {
    id: 6,
    name: "The Prince",
    price: 149,
    author: "Niccolò Machiavelli"
  },
  {
    id: 7,
    name: "The Art of Seduction",
    price: 550,
    author: "Robert Greene"
  },
  {
    id: 8,
    name: "Thinking, Fast and Slow",
    price: 450,
    author: "Daniel Kahneman"
  },
  {
    id: 9,
    name: "Psycho-Cybernetics",
    price: 350,
    author: "Maxwell Maltz"
  },
  {
    id: 10,
    name: "What Every BODY is Saying",
    price: 399,
    author: "Joe Navarro"
  }
]);

  return (
    <div style={{textAlign : 'center'}}>
        <br />
        <h1>Books</h1>
        <br />

        <CreateBook bookList={bookList} setBookList={setBookList}></CreateBook>
        <BooksList bookList={bookList} setBookList={setBookList}></BooksList>

    </div>
  )
}
