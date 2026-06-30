import books from "../assets/data/fantasy.json";
import Card from "./Card";

function BookList() {
  return (
    <div className="container">
      <div className="row">
        {books.map((book) => (
          <div key={book.asin} className="col-md-4 mb-4">
            <Card book={book} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookList;
