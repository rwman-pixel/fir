import "./TagButton.css";
export default function TagButton({ title = "????" }) {
  return <button className="TagButton">{title}</button>;
}
