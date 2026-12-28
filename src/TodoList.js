import * as React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Todo from "./Todo";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { getByDisplayValue } from "@testing-library/dom";
import { useState } from "react";
import { useContext } from "react";
import { TodoContext } from "./TodoContext/Todocontext";
import { v4 as uuidv4 } from "uuid";
export default function ToDolist() {
  const [isChecked, setisChecked] = useState(false);
  const [info, setinfo] = useState("");
  const { Todos, setTodos } = useContext(TodoContext);
  const [filte, setfilter] = useState("all");
  function handleCheckclick(id) {
    const updateTodo = Todos.map((e) => {
      if (e.id === id) {
        e.isComplet = !e.isComplet;
      }
      return e;
    });
    setTodos(updateTodo);
  }
  function addTodo() {
    const newinfo = {
      id: uuidv4(),
      title: info,
      details: "",
      isComplet: true,
      isChecked: false,
    };
    setTodos([...Todos, newinfo]);
    setinfo("");
  }

  function editTodo(t, d) {
    setinfo(t);
    setisChecked(true);
  }
  function handletodostype(e) {
    setfilter(e.target.value);
  }
  const completarray = Todos.filter((e) => {
    return e.isComplet;
  });
  const incompletarray = Todos.filter((e) => {
    return !e.isComplet;
  });
  let array = Todos;
  if (filte === "iscomplet") {
    array = completarray;
  } else {
    array = incompletarray;
  }

  return (
    <>
      <CssBaseline />
      <Container maxWidth="sm">
        {" "}
        <Card sx={{ minWidth: 275, textAlign: "center" }}>
          <CardContent>
            <Typography
              gutterBottom
              variant="h3"
              sx={{ color: "text.secondary" }}
            >
              ToDo
            </Typography>
            <Divider />
            <ToggleButtonGroup
              value={filte}
              style={{ marginTop: "8px", direction: "ltr" }}
            >
              <ToggleButton value="all" key="left">
                do
              </ToggleButton>

              <ToggleButton value="iscomplet" key="center">
                done
              </ToggleButton>

              <ToggleButton value="non-complet" key="right">
                todo
              </ToggleButton>
            </ToggleButtonGroup>
            {array.map((e) => {
              return (
                <Todo
                  key={e.id}
                  isComplet={e.isComplet}
                  todo={e}
                  handlecheckclick={handleCheckclick}
                  editTodo={editTodo}
                ></Todo>
              );
            })}
            <Grid container style={{ marginTop: "10px" }}>
              <Grid size={8}>
                <TextField
                  style={{ width: "100%" }}
                  id="outlined-basic"
                  label="enter the quest"
                  variant="outlined"
                  value={info}
                  onChange={(e) => setinfo(e.target.value)}
                />
              </Grid>
              <Grid
                size={4}
                style={{ display: "flex", justifyContent: "space-around" }}
              >
                <Button
                  variant="contained"
                  style={{ width: "100%", height: "100%" }}
                  onClick={isChecked ? editTodo : addTodo}
                >
                  Contained
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
