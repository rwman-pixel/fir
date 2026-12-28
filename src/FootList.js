import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

import TextField from "@mui/material/TextField";

export default function footlist() {
  return (
    <div>
      <Box
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: "25ch" } }}
        noValidate
        autoComplete="off"
      >
        <TextField
          id="The title of the mession"
          label="Outlined"
          variant="outlined"
        />
      </Box>
      <Stack spacing={2} direction="row">
        <Button variant="contained">Add</Button>
      </Stack>
    </div>
  );
}
