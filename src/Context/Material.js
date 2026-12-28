import Accordion from "@mui/material/Accordion";
import AccordionActions from "@mui/material/AccordionActions";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Button from "@mui/material/Button";
import Switch from "@mui/material/Switch";
import Container from "@mui/material/Container";
import FormControlLabel from "@mui/material/FormControlLabel";
import Collapse from "@mui/material/Collapse";
import * as React from "react";
const label = { inputProps: { "aria-label": "Switch demo" } };
export default function Material() {
  const [checked, setChecked] = React.useState(false);
  const icon = (
    <div
      style={{
        background: "purple",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
      }}
    >
      <h1>Hellow world</h1>
      <svg width="100" height="300"></svg>
    </div>
  );
  return (
    <Container maxWidth="md">
      <div>
        {" "}
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography component="span">Accordion 1</Typography>
          </AccordionSummary>
          <AccordionDetails>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel2-content"
            id="panel2-header"
          >
            <Typography component="span">Accordion 2</Typography>
          </AccordionSummary>
          <AccordionDetails
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
            }}
          >
            <FormControlLabel
              control={
                <Switch
                  checked={checked}
                  onChange={() => setChecked((prev) => !prev)}
                />
              }
              label="Show"
            />
          </AccordionDetails>
        </Accordion>
      </div>
      <div>
        <Collapse collapsedSize={40} in={checked}>
          {icon}
        </Collapse>
      </div>
    </Container>
  );
}
