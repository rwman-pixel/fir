import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";

export default function HeadList() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>DoList</h1>
      <ButtonGroup variant="outlined" aria-label="Basic button group">
        <Button>All</Button>
        <Button>Done</Button>
        <Button>Undone</Button>
      </ButtonGroup>
    </div>
  );
}
