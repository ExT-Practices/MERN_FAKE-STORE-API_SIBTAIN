function Loader({ text = "Loading products..." }) {
  return (
    <div className="loader" role="status">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  );
}

export default Loader;
