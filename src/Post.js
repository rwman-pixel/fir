export default function Post({
  postName = "you are not welcom",
  postBody = "???",
}) {
  return (
    <div
      style={{
        pading: "10px",
        border: "2px solid green",
        margin: "20px",
        textAlign: "center",
      }}
    >
      <h2>{postName}</h2>
      <hr />
      <p>{postBody}</p>
    </div>
  );
}
