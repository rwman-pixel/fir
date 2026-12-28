import "./App.css";
import "./TagButton.css";
export default function Modal({ isVisable, errormessage }) {
  if (isVisable) {
    return (
      <div id="modal">
        <div id="modal2">
          {/* <h1>The Form Has Been Submitted Successfully</h1> */}

          <h1 style={{ color: errormessage ? "red" : "green" }}>
            {errormessage != null
              ? errormessage
              : "The Form Has Been Submitted Successfully"}
          </h1>
        </div>
      </div>
    );
  } else {
    return <></>;
  }
}
