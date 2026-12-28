import { useParams } from "react-router";
import { useContext } from "react";
import { postContext } from "./Context/postContext";

export default function PostDetaills({ title, body }) {
  const posts = useContext(postContext);
  const { postId } = useParams();
  const post = posts.find((p) => {
    return (p.id = postId);
  });

  console.log(post);
  return (
    <>
      <h2>Post Detaills Page</h2>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </>
  );
}
