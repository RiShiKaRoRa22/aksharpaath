"use client";
import React, {useState,useEffect} from 'react';
import Header from '../components/Header.jsx';
import SubjectsSidebar from '../components/SubjectsSidebar.jsx';
import CardComponent from '../components/CardComponent.jsx';
import { useAuth } from "../context/AuthProvider.js"; 

export default function Notes(){
    const[notes,setNotes] = useState([]);
    const[selectedSubject,setSelectedSubject] = useState(0);
    const { student } = useAuth();

    useEffect(() => {
        fetch("/api/notes")
        .then((response) => response.json())
        .then((data) => setNotes(data))
        .catch((error) => console.error("Error fetching notes:", error));

    }, []);

   useEffect(() => {
  console.log("Student from context:", student);
}, [student]);

useEffect(() => {
  console.log("Fetched notes:", notes);
}, [notes]);

console.log("Student.ClassId:", student?.ClassId);
console.log("All Notes:", notes.map(n => ({ NotesId: n.NotesId, ClassId: n.ClassId })));

let filteredNotes = notes;

if (student) {
  filteredNotes = notes.filter(
    (note) => Number(note.ClassId) === Number(student.ClassId)
  );

  if (selectedSubject) {
    filteredNotes = filteredNotes.filter(
      (note) => Number(note.SubjectId) === Number(selectedSubject)
    );
  }
}

    console.log("Filtered Notes:", filteredNotes);

    return(
        <div className="relative bg-white">
            <Header/>
            <div className="h-screen">
               <SubjectsSidebar onSubjectSelect={(subjectId) => setSelectedSubject(subjectId)} />
            </div>
            <h1 className="absolute left-72 top-24 text-black font-roboto text-3xl font-bold tracking-wide text-left">Study Notes</h1>
            <h3 className="absolute left-72 top-33 text-[#686565] font-roboto text-lg font-medium tracking-normal text-left">Read simple notes to revise anytime</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-8 absolute top-42 left-72  h-[34rem] scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 overflow-y-auto p-4 ">
            {filteredNotes.map((note) => (
                    <CardComponent
                    content={note.Content}
                    isCompleted={true}
                    title={note.Title}
                    subjectId={note.SubjectId}
                    key={note.NotesId}
                    />

            ))}
            </div>

        </div>
    );
}