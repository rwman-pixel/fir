import Card from "@mui/material/Card";
import "./App.css";
import CardContent from "@mui/material/CardContent";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import CheckIcon from "@mui/icons-material/Check";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useContext } from "react";
import { TodoContext } from "./TodoContext/Todocontext";
import * as React from "react";
import { useState } from "react";

export default function Todo({ isComplet, todo, handlecheckclick }) {
  // handlefunctions
  const [open, setopen] = useState(false);
  const { Todos, setTodos } = useContext(TodoContext);
  const [openforedit, seteditopen] = useState(false);
  const [title, settitle] = useState("");
  const [task, settask] = useState("");

  function changeInfo(id) {
    setTodos(
      Todos.map((e) => (e.id = id ? { ...e, title: title, details: task } : e))
    );
    handlecloseedit();
  }

  function handleopenedit() {
    seteditopen(true);
  }
  function handleopenedit() {
    seteditopen(true);
  }
  function handlecloseedit() {
    seteditopen(false);
  }
  function handleCheck() {
    handlecheckclick(todo.id);
  }
  function handleClickOpen() {
    setopen(true);
  }
  function handleClose() {
    setopen(false);
  }
  function deleteTodo() {
    const updatedTodos = Todos.filter((p) => {
      return p.id !== todo.id;
    });
    setTodos(updatedTodos);
  }

  // / handlefunctions
  return (
    <>
      <Dialog open={openforedit} onClose={handlecloseedit}>
        <DialogTitle>Subscribe</DialogTitle>
        <DialogContent>
          <DialogContentText>
            To subscribe to this website, please enter your email address here.
            We will send updates occasionally.
          </DialogContentText>
          <form id="subscription-form">
            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="text"
              label="Title"
              type="text"
              fullWidth
              variant="standard"
              onChange={(e) => settitle(e.target.value)}
            />
          </form>
          <form id="subscription-form">
            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="text"
              label="Task"
              type="text"
              fullWidth
              variant="standard"
              onChange={(e) => settask(e.target.value)}
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handlecloseedit}>Cancel</Button>
          <Button onClick={() => changeInfo(todo.id)}>Change</Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          {"Use Google's location service?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you whant delete this shit
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} autoFocus>
            Canele
          </Button>
          <Button onClick={deleteTodo}>Delete</Button>
        </DialogActions>
      </Dialog>
      <Card
        sx={{
          minWidth: 275,
          background: "#283593",
          marginTop: "10PX",
        }}
      >
        <CardContent>
          <Grid container spacing={2} alignItems={"center"}>
            <Grid size={8}>
              {" "}
              <Typography
                gutterBottom
                variant="h4"
                sx={{ color: "white", textAlign: "right" }}
              >
                {todo.title}
              </Typography>
              <Typography
                gutterBottom
                variant="h6"
                sx={{ color: "white", textAlign: "right" }}
              >
                {todo.details}
              </Typography>
            </Grid>
            <Grid
              size={4}
              sx={{
                textAlign: "center",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              {" "}
              <IconButton
                onClick={handleCheck}
                aria-label="chek"
                style={{
                  background: isComplet ? "green" : "white",
                  color: isComplet ? "white" : "green",
                  border: "2px green solid",
                }}
              >
                <CheckIcon />
              </IconButton>
              <IconButton
                onClick={handleopenedit}
                className="btn"
                aria-label="edit"
                style={{
                  background: "white",
                  color: "blue",
                  border: "2px blue solid",
                }}
              >
                <EditIcon />
              </IconButton>{" "}
              <IconButton
                className="btn"
                aria-label="delete"
                onClick={handleClickOpen}
                style={{
                  background: "white",
                  color: "red",
                  border: "2px red solid",
                }}
              >
                <DeleteIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
