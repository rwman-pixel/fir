import Myinput from "./Myinput";
export default function MyComponent({}) {
  return (
    <>
      <h1>This is the header of the component</h1>
      <lable style={{ color: "white", paddingTop: "9px" }}></lable>
      <Myinput />
      <h1>This the footer of the component</h1>
    </>
  );
}
