export default function Post({ postName, children, postBody, id }) {
  return (
    <div className="post" key={id}>
      <h1>{postName}</h1>
      {children}
      <hr />
      <p>{postBody}</p>
    </div>
  );
}
