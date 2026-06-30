import { useState } from "react";
import Header from "./Header";
import CreateArea from "./assets/CreateArea";
import Note from "./Note";
import Footer from "./assets/Footer";

function App() {
  const [note, setNote] = useState([]);

  function addNote(newNote) {
    setNote((prevNotes) => {
      return [...prevNotes, newNote];
    });
  }
  function deletenote (id)
  {
    setNote(prevNotes => {
      return prevNotes.filter((noteItem,index) => {
        return index!==id;
      });
    });
  }

  return (
    <>
      <Header />

      {note.map((noteItem, index) => {
        return (
          <Note
            key={index}
            id={index}
            title={noteItem.title}
            content={noteItem.content}
            onDelete={deletenote}
          />
        );
      })}

      <CreateArea onAdd={addNote} />
      <Footer></Footer>
    </>
    
  );
  
}


export default App;