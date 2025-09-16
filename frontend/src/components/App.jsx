import React, { useState,useEffect } from "react";
import axios from "axios";  
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";

function App() {
  const [notes, setNotes] = useState([]);

    const fetchNotes= async()=>
    {
      try{
        const response=await axios.get("http://localhost:3000/");
        console.log(response.data);
        setNotes(response.data);
      }
      catch(err)
      {
        console.log("error fetching notes from backend",err);
      }
    };
    
   
    useEffect(()=>
  {fetchNotes();
  },[]);
  

  function deleteNote(id) {
    axios.delete(`http://localhost:3000/delete/${id}`);
    fetchNotes();
  }
  // function addNote(newNote) {
  //   setNotes(prevNotes => {
  //     return [...prevNotes, newNote];
  //   });
  // }

  // function deleteNote(id) {
  //   setNotes(prevNotes => {
  //     return prevNotes.filter((noteItem, index) => {
  //       return index !== id;
  //     });
  //   });
  // }

  return (
    <div>
      <Header />
      <CreateArea onAdd={fetchNotes} />

      <div className="notes-container">
      {notes.map((noteItem, index) => {
        return (
          <Note
            key={noteItem.id}
            id={noteItem.id}
            title={noteItem.title}
            content={noteItem.content}
           onDelete={deleteNote}
          />
        );
      })} </div>
      <Footer />
    </div>
  );
}

export default App;
