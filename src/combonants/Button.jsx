export default function Button({ header, children, title, id }) {
  return (
    <button className="button" key={id}>
      <h4>{title}</h4>
      <p>{header}</p>
      {children}
    </button>
  );
}
