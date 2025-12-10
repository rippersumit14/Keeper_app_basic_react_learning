import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import notes from "../notes";


function App() {
  return (
    <div className="App">
      <Header />
      <h1>My keeper</h1> {/*Challenge. Add a header to the App*/}

      <div className="notes-list"></div>
      {/*Challenge. Add a notes-list to the App*/}
      {notes.map((note) => (
        <Note
        key = {note.key}
        title = {note.title}
        content = {note.content}  
        />
      ))}
      <Footer />
    </div>
  );
}

export default App;
