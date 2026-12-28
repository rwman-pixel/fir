import { Link } from "react-router";
import { postContext } from "./Context/postContext";
import { useContext } from "react";
export default function PostsList() {
  const posts = useContext(postContext);
  let postlist = posts.map((post) => {
    return (
      <Link key={post.id} to="/PostDetaills">
        <div
          style={{ background: "orange", padding: "10px", marginTop: "10px" }}
        >
          <h1>{post.title}</h1>
        </div>
      </Link>
    );
  });
  return <>{postlist}</>;
}
