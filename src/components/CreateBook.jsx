import { useState } from "react";

export const CreateBook = ({ bookList, setBookList }) => {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [author, setAuthor] = useState("");

  const addBook = (event) => {
    event.preventDefault();

    const book = {
      id: Number(id),
      name: name.trim(),
      price: Number(price),
      author: author.trim(),
    };

    setBookList([...bookList, book]);
    setId("");
    setName("");
    setPrice("");
    setAuthor("");
  };

  return (
    <div>
      <h2>Add book</h2>
      <form onSubmit={addBook}>
        <div>
          <label htmlFor="book-id">ID: </label>
          <input
            id="book-id"
            type="number"
            step="1"
            required
            value={id}
            onChange={(event) => setId(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="book-name">Name: </label>
          <input
            id="book-name"
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="book-price">Price: </label>
          <input
            id="book-price"
            type="number"
            min="0"
            step="any"
            required
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="book-author">Author: </label>
          <input
            id="book-author"
            type="text"
            required
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
          />
        </div>
        <button className="btn btn-primary" type="submit">
          Add
        </button>
      </form>
    </div>
  );
};
