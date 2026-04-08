import React, { useState } from 'react'
import NoteBox from './components/NoteBox';

const App = () => {

  const [noteHeading, setNoteHeading] = useState("");
  const [noteDescription, setNoteDescription] = useState("");

  const [noteList, setNoteList] = useState([])

  const handleSubmit = (event) => {
    event.preventDefault();

    if(!noteHeading){
      setNoteDescription("");
    }

    if(!noteDescription){
      setNoteHeading("");
    }

    if(!noteDescription || !noteHeading){
      alert("Please enter valid inputs to proceed")
      return;
    }

    const newNote = {
      heading: noteHeading,
      description: noteDescription,
      key: Date.now()
    }

    setNoteList([...noteList, newNote]);
    setNoteDescription("");
    setNoteHeading("");
  }

  function handleDelete(id){
    const newNoteList=noteList.filter((notes)=> notes.key!=id );
    setNoteList(newNoteList);
  }

  return (
    <div className="noteApp">

      <h1>Note Making App</h1>
      <form className='addNoteForm'>
        <input type="text" placeholder='Write the heading of the Note *'
          className="noteHeading" value={noteHeading}
          onChange={(event) => setNoteHeading(event.target.value)} />
        <textarea className="noteDescription" placeholder='Enter the description of Note *'
          value={noteDescription}
          onChange={(event) => setNoteDescription(event.target.value)} />

        <button id="add-btn" onClick={handleSubmit}>Add Note</button>
      </form>

      {(!noteList.length == 0) ? <><hr /><h1 style={{ paddingTop: "20px" }}>Recent Notes</h1></> : <></>}
      <div className='notesDisplayBox'>
        {noteList.map((notes) => {
          return (
            <NoteBox 
            key={notes.key}
            id={notes.key}
            heading={notes.heading}
            description={notes.description}
            deleteNote={handleDelete}/>
            
          )
        })}
      </div>
    </div>
  )
}

export default App
