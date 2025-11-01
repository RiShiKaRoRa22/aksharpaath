"use client";
import React, {useState} from "react";
import { motion } from "framer-motion";
import SpotlightCard from "../components/Flashcards/SpotlightCard/SpotlightCard.jsx";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../lib/firebase.js";


export default function FlashCard({ text, index, isCompleted, onComplete, FlashcardId}) {
  const[complete, setComplete] = useState(isCompleted);
  // Define positions for stack
  const positions = [
    { x: 0, y: 0, z: 30 },   // Top card
    { x: 10, y: 20, z: 20 },  // Middle card slightly lower
    { x: 20, y: 40, z: 10 },  // Bottom card lowest
  ];

  // Safely get coordinates
  const { x, y, z } = positions[index] || positions[2];
const handleCompleteClick = async () => {
    try {
      setComplete(true);
      if (onComplete) onComplete(FlashcardId); // update parent UI

      // 🔥 Update Firestore field
      const cardRef = doc(db, "Flashcards", FlashcardId);
      await updateDoc(cardRef, { IsCompleted: true });

      console.log(`Flashcard ${FlashcardId} marked as complete ✅`);
    } catch (error) {
      console.error("Error updating Firestore:", error);
    }
  };

  return (
    <motion.div
      className="absolute flex items-center justify-center"
      style={{
        transform: `translate(${x}px, ${y}px)`,
        zIndex: z,
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.3 }}
    >
      <SpotlightCard
        className="relative rounded-2xl w-[52rem] h-[24rem] flex items-center justify-center  shadow-lg"
        spotlightColor="rgba(251, 11, 255, 0.2)"
      >
        <span className="text-black font-roboto text-xl font-medium text-center z-10">{text}</span>
        <button
          className="absolute bottom-4 right-4"
          onClick={handleCompleteClick} 
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="60"
            height="60"
            viewBox="0 0 80 80"
            fill="none"
          >
            <g clipPath="url(#clip0_826_51)">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M0 40C0 29.3913 4.21427 19.2172 11.7157 11.7157C19.2172 4.21427 29.3913 0 40 0C50.6087 0 60.7828 4.21427 68.2843 11.7157C75.7857 19.2172 80 29.3913 80 40C80 50.6087 75.7857 60.7828 68.2843 68.2843C60.7828 75.7857 50.6087 80 40 80C29.3913 80 19.2172 75.7857 11.7157 68.2843C4.21427 60.7828 0 50.6087 0 40ZM37.7173 57.12L60.7467 28.3307L56.5867 25.0027L36.9493 49.5413L23.04 37.952L19.6267 42.048L37.7173 57.12Z"
                fill="black"
              />
            </g>
            <defs>
              <clipPath id="clip0_826_51">
                <rect width="80" height="80" fill="white" />
              </clipPath>
            </defs>
          </svg>
        </button>
      </SpotlightCard>
    </motion.div>
  );
}
