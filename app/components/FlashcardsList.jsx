"use client"
import React, {useState,useEffect} from 'react';
import FlashCard from './Flashcards.jsx';


export default function FlashcardsList(){

    const[cards,setcards] = useState([]);

    useEffect(() => {
  async function fetchFlashcards() {
    try {
      const response = await fetch("/api/flashcards");
      const data = await response.json();
      console.log("📦 Flashcards API response:", data);
      setcards(data);
    } catch (error) {
      console.error("❌ Error fetching flashcards:", error);
    }
  }

  fetchFlashcards();
}, []);


    const handleComplete = () => {
    setcards((prev) => prev.slice(1));
  };

return(
    <div className="relative w-[52rem] h-[28rem] flex items-center justify-center overflow-hidden">
        {!cards.isComplete && 
            cards.slice(0, 3).map((card, index) => (
                <FlashCard
                    key={card.FlashcardId || index}
                    text={card.Content}
                    isCompleted={card.IsCompleted}
                    onComplete={() => handleComplete(card.FlashcardId)}
                    index={index}
                    FlashcardId={card.FlashcardId}
                />
            ))
        }   
    </div>
);

}