"use client";
import React from 'react';

export default function CardComponent({content,isCompleted,title,subjectId}) {
    const images = [
  {
    SubjectId: 1,
    ImageUrl: "https://media.istockphoto.com/id/1439286764/vector/mathematics-hand-lettering-with-mathematical-doodle.jpg?s=612x612&w=0&k=20&c=595UduFrDWjs97lTYglCyLDOy8UN5r3ZKJA5kQdejvg=", // Mathematics
  },
  {
    SubjectId: 2,
    ImageUrl: "https://www.eurokidsindia.com/blog/wp-content/uploads/2024/02/science-exhibitions.jpg", // Science
  },
  {
    SubjectId: 3,
    ImageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-DhZrSV00CLm1KeNl4qVMnZGJx51QTRPEwg&s", // English / Literature
  },
  {
    SubjectId: 4,
    ImageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHehyj6tNNoLXgAMartRCvOKSm_RmmPCivTQ&s", // Social Studies / History
  },
  {
    SubjectId: 5,
    ImageUrl: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80", // Computer Science
  },
];
const subjectImage = images.find(img => img.SubjectId === subjectId)?.ImageUrl;


    return(
        <div className="relative w-[24rem] h-[16rem] bg-white rounded-2xl shadow-2xl">
            
                <img src={subjectImage} alt="Subject Image" className="w-[20rem] h-[10rem] ml-8 rounded-2xl object-cover mt-3" />
        
            <h2 className=" font-roboto text-xl font-medium ml-8 mt-2 ">{title}</h2>
            <a href={content} target="_blank" rel="noopener noreferrer">
            <button className="absolute w-[6rem] h-[2.5rem] bg-[#FF80BE] font-roboto text-lg font-medium rounded-xl right-4 bottom-2" onClick={()=> isCompleted=true}>Open</button>
            </a>
        </div>
    );
}
