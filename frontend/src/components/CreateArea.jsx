import React, { useState } from "react";
import axios from "axios";
import AddIcon from '@mui/icons-material/Add';
import Fab from '@mui/material/Fab';
import Zoom from '@mui/material/Zoom';



function CreateArea(props) {
  const [note, setNote] = useState({
    title: "",
    content: ""
  });
  const [isexpand,setIsexpand]=useState(false);
  function expand()
  {
    setIsexpand(true);
  }
  function handleChange(event) {
    const { name, value } = event.target;

    setNote(prevNote => {
      return {
        ...prevNote,
        [name]: value
      };
    });
  }

  // function submitNote(event) {
  //   props.onAdd(note);
  //   setNote({
  //     title: "",
  //     content: ""
  //   });
  //   event.preventDefault();
  // }
  async function submitNote(event)
  {
      event.preventDefault();
      try
      {
        await axios.post("http://localhost:3000/add", note);
        props.onAdd();
        setNote({ title: "", content: "" });
      }
      catch(err)
      {
        console.log(err);
      }
  }

  return (
    <div>
      <form className="create-note">
        {isexpand &&<input
          name="title"
          onChange={handleChange}
          value={note.title}
          placeholder="Title"
        />}
        <textarea 
        onClick={expand}
          name="content"
          onChange={handleChange}
          value={note.content}
          placeholder="Take a note..."
          rows={isexpand?3:1}
        />
        <Zoom in={isexpand}>
        <Fab onClick={submitNote}>
          <AddIcon />
        </Fab>
         </Zoom>
      </form>
    </div>
  );
}

export default CreateArea;
