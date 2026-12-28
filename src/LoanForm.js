import { LoanInputContexts } from "./Context/LoanForminputContext";
import MyComponent from "./MyComponent";
import Modal from "./Modal";
import "./App.css";
import "./TagButton.css";
import { useState } from "react";
import { useContext } from "react";
import { UseContext } from "./Context/UserContexte";
export default function LoanForm() {
  const Userdata = useContext(UseContext);
  const [errormessage, seterrormessage] = useState(null);
  const [showmodel, setshowmodel] = useState(false);
  const [LoanInputs, setLoanInputs] = useState({
    name: "",
    phonenumber: "",
    age: "",
    checkvalue: false,
    selectvalue: "",
  });
  const disableinput =
    LoanInputs.name === "" ||
    LoanInputs.age === "" ||
    LoanInputs.phonenumber === "";
  function handlechange(event) {
    event.preventDefault();
    if (LoanInputs.age < 18 || LoanInputs.age > 100) {
      seterrormessage("This age is not allowd");
    } else if (
      LoanInputs.phonenumber.length < 10 ||
      LoanInputs.phonenumber.length > 10
    ) {
      seterrormessage("The phone number is incorect");
    }

    setshowmodel(true);
  }
  function handlediv() {
    if (showmodel) {
      setshowmodel(false);
      seterrormessage(null);
    }
  }
  function handleChangeNumberInputs(value) {
    setLoanInputs({ ...LoanInputs, phonenumber: value });
  }
  return (
    <div
      onClick={handlediv}
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1 style={{ color: "white" }}>Hello {Userdata.name}</h1>
      <form
        style={{
          display: "flex",
          flexDirection: "column",
          width: "550px",
          height: "400px",
          backgroundColor: "green",
          borderraduis: "30px",
          alignItems: "center",
          boxShadow: "5px 10px 10px rgba(0,0,0,0.4)",
        }}
      >
        <h2 style={{ color: "white", textAlign: "center" }}>
          Requedting a Loan
        </h2>
        <hr style={{ width: "97%" }} />
        <lable style={{ color: "white", paddingTop: "5px" }}>Name</lable>
        <input
          value={LoanInputs.name}
          onChange={(eve) => {
            setLoanInputs({ ...LoanInputs, name: eve.target.value });
          }}
          type="text"
          style={{ width: "94%", height: "25px", border: "none" }}
        ></input>

        <lable style={{ color: "white", paddingTop: "9px" }}>Age</lable>
        <input
          value={LoanForm.age}
          onChange={(eve) => {
            setLoanInputs({ ...LoanInputs, age: eve.target.value });
          }}
          type="number"
          style={{ width: "94%", height: "25px", border: "none" }}
        ></input>
        <LoanInputContexts.Provider
          value={{
            lablename: "phone number",
            value: LoanInputs.phonenumber,
            handleChange: handleChangeNumberInputs,
          }}
        >
          {" "}
          <MyComponent />
        </LoanInputContexts.Provider>

        <lable style={{ color: "white", marginTop: "20px" }}>
          Are You Employee
        </lable>

        <input
          checked={LoanInputs.checkvalue}
          onChange={(eve) => {
            setLoanInputs({ ...LoanInputs, checkvalue: eve.target.checked });
          }}
          type="checkbox"
          style={{ width: "40px", height: "40px" }}
        ></input>
        <lable style={{ color: "white" }}>Salary</lable>
        <select
          style={{ width: "95%", height: "31px", border: "none" }}
          value={LoanInputs.selectvalue}
          onChange={(eve) => {
            setLoanInputs({ ...LoanInputs, selectvalue: eve.target.value });
          }}
        >
          <option>Less Then 500$ </option>
          <option>More Then 500$</option>
          <option>Equale Then 500$</option>
        </select>
        <button
          onClick={handlechange}
          className={disableinput ? "inputname" : ""}
          disabled={disableinput}
          id="inputn"
        >
          submit
        </button>
      </form>
      <Modal errormessage={errormessage} isVisable={showmodel} />
    </div>
  );
}
