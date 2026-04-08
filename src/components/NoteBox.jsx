import React from 'react'

const NoteBox = (notes) => {
    return (
        <div className="recentNotes">
            <h2>{notes.heading}</h2>
            <div className='noteContent'>{notes.description}</div>
            <button id="del-btn" onClick={()=>notes.deleteNote(notes.id)}>Delete</button>
        </div>
    )
}

export default NoteBox
