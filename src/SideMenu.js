import "./TagButton.css";
import TagButton from "./TageButton";
export default function SideMenu() {
  const category = [
    {
      uniqueid: 1,
      title: "do it",
      src: "",
    },
    {
      uniqueid: 2,
      title: "Nooooo",
      src: "",
    },
    {
      uniqueid: 3,
      title: "like!",
      src: "",
    },
    {
      uniqueid: 4,
      title: "ohhhh",
      src: "",
    },
  ];
  const categorylist = category.map((cat) => {
    return <TagButton unique={cat.uniqueid} title={cat.title} />;
  });
  return (
    <div
      style={{
        margin: "25px",
        border: "5px solid teal",
      }}
    >
      {categorylist}
    </div>
  );
}
