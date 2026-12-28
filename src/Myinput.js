import { useContext } from "react";
import { LoanInputContexts } from "./Context/LoanForminputContext";
export default function Myinput({}) {
  const inputContexts = useContext(LoanInputContexts);
  return (
    <>
      <lable style={{ color: "white", paddingTop: "9px" }}>
        {inputContexts.lablename}
      </lable>
      <input
        value={inputContexts.value}
        onChange={(eve) => {
          inputContexts.handleChange(eve.target.value);
        }}
        type="number"
        style={{ width: "94%", height: "25px", border: "none" }}
      ></input>
    </>
  );
}
