"use client";
import React, {useState,useEffect} from 'react';

export default function SubjectsSidebar({onSubjectSelect}) {
  const[subjects,setSubjects] = useState([]);

  useEffect(() => {
    fetch('/api/subjects')
      .then((response) => response.json())
      .then((data) => setSubjects(data))
      .catch((error) => console.error('Error fetching subjects:', error));
  }, []
  );

    return(
        <div className="relative left-2 top-24 w-[16rem] h-screen overflow-y-auto bg-white shadow-md border-r-2 border-gray-300 pt-4">
          <h1 className="font-roboto text-xl font-bold text-black pl-4" >Subjects</h1> 
          <div className="mt-2"> 
          {subjects.map((subject) => (
            <button key={subject.SubjectId} className="w-[14rem] h-[3rem] ml-4  bg-white font-roboto text-lg font-medium text-[#686565] hover:bg-[#FFE5F3] text-left pl-4 rounded-lg" onClick={()=> {onSubjectSelect(subject.SubjectId) 
              console.log("Selected Subject ID:", subject.SubjectId);
             }
           } >
              {subject.SubjectName}
            </button>
          ))}
          </div>
        </div>
    );
}