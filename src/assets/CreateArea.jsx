// CreateArea.jsx

import AddIcon from "@mui/icons-material/Add";
import { Fab } from "@mui/material";
import { useState } from "react";

export default function CreateArea(props) {

  const[isExpanded ,SetExapanded] = useState(false);
  const [note, setNote] = useState({
    title: "",
    content: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setNote((prevNote) => {
      return {
        ...prevNote,
        [name]: value,
      };
    });
  }

  function submitNote(event) {
    props.onAdd(note);

    setNote({
      title: "",
      content: "",
    });

    event.preventDefault();
  }
  function expand (){
    SetExapanded(true);
  }

  return (
    <form className="create-note">
      {isExpanded ? <input
        type="text"
        name="title"
        placeholder="Title"
        onChange={handleChange}
        value={note.title}
      />
:  ""}
      
      <textarea
        name="content"
        rows={isExpanded ? 3:1}
        onClick={expand}
        placeholder="Enter a task"
        onChange={handleChange}
        value={note.content}
      />

      <Fab onClick={submitNote}>
        <AddIcon />
      </Fab>
    </form>
  );
}
