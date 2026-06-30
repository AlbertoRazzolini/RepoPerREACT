function Card({ book }) {
  return (
    <div>
      <img src={book.img} alt={book.title} className="w-100" />
      <p className="mt-2">{book.title}</p>
    </div>
  );
}

export default Card;
