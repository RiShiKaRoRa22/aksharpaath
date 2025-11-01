"use client"
import React,{useState,useEffect} from 'react';
import Header from '../components/Header.jsx';
import FlashCardList from '../components/FlashcardsList.jsx';
import {useRouter} from 'next/navigation';

export default function Dashboard({studentId}){
     const [progress, setProgress] = useState([]);
     const router = useRouter();

  useEffect(() => {
    async function fetchProgress() {
      const res = await fetch(`/api/student/${studentId}/progress`);
      const data = await res.json();
      setProgress(data);
    }
    fetchProgress();
  }, [studentId]);

  
    return(
        <div className="bg-white dark:bg-white">
            <Header/>
            <div className="pt-30 ml-25">
                <FlashCardList/>
            </div>
            <div className="flex flex-col justify-end items-end content-start mr-10 mt-10">
            <button className="absolute top-40 right-25 w-[28rem] h-[11rem] bg-[#FF80BE] rounded-2xl shadow-2xl text-black font-roboto text-3xl font-medium text-center" onClick={() => router.push('/quiz')}>
                Quiz
            </button>
             <button className="absolute top-88 right-25 w-[28rem] h-[11rem] bg-[#FF80BE] rounded-2xl shadow-2xl text-black font-roboto text-3xl font-medium text-center" onClick={() => router.push('/notes')}>
                Notes
            </button>
            </div>
          
        </div>
    );
}