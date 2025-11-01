import { db } from "./firebase";
import { collection, doc, setDoc } from "firebase/firestore";

export async function seedFirestore() {

  try {
    // ---------- CLASSES ----------
    const classes = [
      { ClassId: 1, Class: "Class 6" },
      { ClassId: 2, Class: "Class 7" },
      { ClassId: 3, Class: "Class 8" },
      { ClassId: 4, Class: "Class 9" },
      { ClassId: 5, Class: "Class 10" },
    ];

    // ---------- SUBJECTS ----------
    // ---------- SUBJECTS ----------
const subjects = [
  { SubjectId: 1, SubjectName: "Mathematics" },
  { SubjectId: 2, SubjectName: "Science" },
  { SubjectId: 3, SubjectName: "English" },
  { SubjectId: 4, SubjectName: "Social Studies" },
  { SubjectId: 5, SubjectName: "Computer Science" },
];

    // ---------- STUDENTS ----------
   const students = [
  { StudentId: 1, StudentName: "Aarav Sharma", Password: "aarav123", ClassId: 8, Duration: "45 mins", StartTime: "09:00 AM", EndTime: "09:45 AM", Date: "2025-10-28" },
  { StudentId: 2, StudentName: "Isha Patel", Password: "isha123", ClassId: 9, Duration: "50 mins", StartTime: "10:00 AM", EndTime: "10:50 AM", Date: "2025-10-28" },
  { StudentId: 3, StudentName: "Rohan Mehta", Password: "rohan123", ClassId: 10, Duration: "55 mins", StartTime: "11:00 AM", EndTime: "11:55 AM", Date: "2025-10-28" },
  { StudentId: 4, StudentName: "Neha Verma", Password: "neha123", ClassId: 7, Duration: "40 mins", StartTime: "08:30 AM", EndTime: "09:10 AM", Date: "2025-10-29" },
  { StudentId: 5, StudentName: "Karan Singh", Password: "karan123", ClassId: 8, Duration: "45 mins", StartTime: "09:00 AM", EndTime: "09:45 AM", Date: "2025-10-29" },
  { StudentId: 6, StudentName: "Simran Kaur", Password: "simran123", ClassId: 9, Duration: "50 mins", StartTime: "10:15 AM", EndTime: "11:05 AM", Date: "2025-10-29" },
  { StudentId: 7, StudentName: "Aditya Nair", Password: "aditya123", ClassId: 10, Duration: "55 mins", StartTime: "11:15 AM", EndTime: "12:10 PM", Date: "2025-10-29" },
  { StudentId: 8, StudentName: "Meera Joshi", Password: "meera123", ClassId: 7, Duration: "40 mins", StartTime: "08:00 AM", EndTime: "08:40 AM", Date: "2025-10-30" },
  { StudentId: 9, StudentName: "Rahul Gupta", Password: "rahul123", ClassId: 8, Duration: "45 mins", StartTime: "09:30 AM", EndTime: "10:15 AM", Date: "2025-10-30" },
  { StudentId: 10, StudentName: "Tanya Kapoor", Password: "tanya123", ClassId: 9, Duration: "50 mins", StartTime: "10:30 AM", EndTime: "11:20 AM", Date: "2025-10-30" },
  { StudentId: 11, StudentName: "Vivek Chauhan", Password: "vivek123", ClassId: 10, Duration: "55 mins", StartTime: "12:00 PM", EndTime: "12:55 PM", Date: "2025-10-30" },
  { StudentId: 12, StudentName: "Pooja Desai", Password: "pooja123", ClassId: 7, Duration: "40 mins", StartTime: "08:45 AM", EndTime: "09:25 AM", Date: "2025-10-31" },
  { StudentId: 13, StudentName: "Ritik Agarwal", Password: "ritik123", ClassId: 8, Duration: "45 mins", StartTime: "09:15 AM", EndTime: "10:00 AM", Date: "2025-10-31" },
  { StudentId: 14, StudentName: "Sneha Iyer", Password: "sneha123", ClassId: 9, Duration: "50 mins", StartTime: "10:45 AM", EndTime: "11:35 AM", Date: "2025-10-31" },
  { StudentId: 15, StudentName: "Devansh Reddy", Password: "devansh123", ClassId: 10, Duration: "55 mins", StartTime: "11:30 AM", EndTime: "12:25 PM", Date: "2025-10-31" },
  { StudentId: 16, StudentName: "Aisha Khan", Password: "aisha123", ClassId: 7, Duration: "40 mins", StartTime: "08:15 AM", EndTime: "08:55 AM", Date: "2025-11-01" },
  { StudentId: 17, StudentName: "Arjun Das", Password: "arjun123", ClassId: 8, Duration: "45 mins", StartTime: "09:45 AM", EndTime: "10:30 AM", Date: "2025-11-01" },
  { StudentId: 18, StudentName: "Riya Sharma", Password: "riya123", ClassId: 9, Duration: "50 mins", StartTime: "11:00 AM", EndTime: "11:50 AM", Date: "2025-11-01" },
  { StudentId: 19, StudentName: "Manav Patel", Password: "manav123", ClassId: 10, Duration: "55 mins", StartTime: "12:15 PM", EndTime: "01:10 PM", Date: "2025-11-01" },
  { StudentId: 20, StudentName: "Ishita Rao", Password: "ishita123", ClassId: 8, Duration: "45 mins", StartTime: "10:00 AM", EndTime: "10:45 AM", Date: "2025-11-01" }
];


    // ---------- FLASHCARDS ----------
   const flashcards = [
  { FlashcardId: "flashcard_1", Content: "A triangle’s angles always add up to 180°. The sum of any two sides of a triangle must be greater than the third side. Triangles can be classified as scalene, isosceles, or equilateral based on their sides, and as acute, obtuse, or right-angled based on their angles.", SubjectId: 1, ClassId: 6, IsCompleted: false },
  { FlashcardId: "flashcard_2", Content: "The human heart is a muscular organ that pumps blood throughout the body. It has four chambers — two atria and two ventricles. The right side pumps deoxygenated blood to the lungs, while the left side pumps oxygenated blood to the rest of the body.", SubjectId: 2, ClassId: 7, IsCompleted: true },
  { FlashcardId: "flashcard_3", Content: "Nouns are naming words used for people, places, things, or ideas. For example, ‘river’, ‘courage’, and ‘teacher’ are nouns. Proper nouns always begin with a capital letter, while common nouns are general names for things.", SubjectId: 3, ClassId: 6, IsCompleted: false },
  { FlashcardId: "flashcard_4", Content: "Photosynthesis is the process by which green plants make their own food using sunlight, carbon dioxide, and water. This process occurs in the chloroplasts of plant cells and produces glucose and oxygen. It is vital for maintaining oxygen levels on Earth.", SubjectId: 2, ClassId: 8, IsCompleted: false },
  { FlashcardId: "flashcard_5", Content: "The Pythagoras theorem states that in a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the other two sides (a² + b² = c²). It helps calculate distances and is widely used in geometry, physics, and architecture.", SubjectId: 1, ClassId: 9, IsCompleted: true },
  { FlashcardId: "flashcard_6", Content: "Adjectives describe or modify nouns to give more information about them. They can express qualities, quantities, sizes, colors, or emotions. For example, 'a beautiful garden' uses the adjective 'beautiful' to describe the noun 'garden'.", SubjectId: 3, ClassId: 7, IsCompleted: false },
  { FlashcardId: "flashcard_7", Content: "The CPU, or Central Processing Unit, is the brain of a computer. It carries out instructions from programs by performing arithmetic, logic, and input/output operations. It consists mainly of the ALU, CU, and registers.", SubjectId: 5, ClassId: 9, IsCompleted: false },
  { FlashcardId: "flashcard_8", Content: "The water cycle describes the continuous movement of water on, above, and below the Earth's surface. It involves processes such as evaporation, condensation, precipitation, and collection. This cycle maintains life and weather patterns.", SubjectId: 2, ClassId: 6, IsCompleted: true },
  { FlashcardId: "flashcard_9", Content: "India gained independence from British rule on 15th August 1947. The freedom struggle was led by many leaders including Mahatma Gandhi, who advocated non-violence and truth.", SubjectId: 4, ClassId: 8, IsCompleted: false },
  { FlashcardId: "flashcard_10", Content: "HTML stands for HyperText Markup Language. It structures the content of web pages using elements like headings, paragraphs, and links.", SubjectId: 5, ClassId: 10, IsCompleted: false },
  { FlashcardId: "flashcard_11", Content: "Electric current is the flow of electric charge. It is measured in amperes and flows from the positive to the negative terminal of a cell in a circuit.", SubjectId: 2, ClassId: 8, IsCompleted: true },
  { FlashcardId: "flashcard_12", Content: "Verbs are action words that describe what a person or thing does. For example, ‘run’, ‘speak’, and ‘write’ are verbs.", SubjectId: 3, ClassId: 6, IsCompleted: true },
  { FlashcardId: "flashcard_13", Content: "The Solar System consists of the Sun and all celestial bodies that orbit it, including eight planets, dwarf planets, asteroids, and comets.", SubjectId: 2, ClassId: 7, IsCompleted: false },
  { FlashcardId: "flashcard_14", Content: "Fractions represent parts of a whole. A fraction has a numerator and denominator, showing how many equal parts are taken and how many make up the whole.", SubjectId: 1, ClassId: 6, IsCompleted: false },
  { FlashcardId: "flashcard_15", Content: "The Indian Constitution came into effect on 26th January 1950. It is the supreme law of India and establishes the framework for governance.", SubjectId: 4, ClassId: 9, IsCompleted: true },
  { FlashcardId: "flashcard_16", Content: "CSS (Cascading Style Sheets) controls the layout and design of web pages. It allows developers to change colors, fonts, spacing, and animations.", SubjectId: 5, ClassId: 10, IsCompleted: true },
  { FlashcardId: "flashcard_17", Content: "Decimals are another way of writing fractions. The place value system helps in understanding decimal numbers like 0.25 or 3.14.", SubjectId: 1, ClassId: 7, IsCompleted: false },
  { FlashcardId: "flashcard_18", Content: "Respiration is the process of breaking down glucose in cells to release energy. It occurs in the mitochondria and produces carbon dioxide and water.", SubjectId: 2, ClassId: 9, IsCompleted: true },
  { FlashcardId: "flashcard_19", Content: "The Mughal Empire was one of the largest empires in Indian history, established by Babur in 1526 after the First Battle of Panipat.", SubjectId: 4, ClassId: 8, IsCompleted: false },
  { FlashcardId: "flashcard_20", Content: "JavaScript is a programming language used to make web pages interactive. It can manipulate the DOM, handle events, and work with APIs.", SubjectId: 5, ClassId: 10, IsCompleted: true }
];


    // ---------- NOTES ----------
    const notes = [
  { NotesId: "notes_1", Title: "Basic Geometry", Content: "https://ncert.nic.in/textbook/pdf/hmje101.pdf", SubjectId: 1, ClassId: 6, IsCompleted: false },
  { NotesId: "notes_2", Title: "Digestive System", Content: "https://ncert.nic.in/textbook/pdf/hbsc104.pdf", SubjectId: 2, ClassId: 7, IsCompleted: false },
  { NotesId: "notes_3", Title: "Grammar Basics", Content: "https://ncert.nic.in/textbook/pdf/henh101.pdf", SubjectId: 3, ClassId: 6, IsCompleted: true },
  { NotesId: "notes_4", Title: "Indian Constitution", Content: "https://ncert.nic.in/textbook/pdf/hssh101.pdf", SubjectId: 4, ClassId: 9, IsCompleted: false },
  { NotesId: "notes_5", Title: "Introduction to Computers", Content: "https://ncert.nic.in/textbook/pdf/keip101.pdf", SubjectId: 5, ClassId: 8, IsCompleted: false },
  { NotesId: "notes_6", Title: "Light and Reflection", Content: "https://ncert.nic.in/textbook/pdf/hbsc106.pdf", SubjectId: 2, ClassId: 8, IsCompleted: true },
  { NotesId: "notes_7", Title: "Quadratic Equations", Content: "https://ncert.nic.in/textbook/pdf/hmje102.pdf", SubjectId: 1, ClassId: 9, IsCompleted: false },
  { NotesId: "notes_8", Title: "The Solar System", Content: "https://ncert.nic.in/textbook/pdf/hbsc103.pdf", SubjectId: 2, ClassId: 6, IsCompleted: true },
  { NotesId: "notes_9", Title: "Speech Writing", Content: "https://ncert.nic.in/textbook/pdf/henh104.pdf", SubjectId: 3, ClassId: 10, IsCompleted: false },
  { NotesId: "notes_10", Title: "Networking Basics", Content: "https://ncert.nic.in/textbook/pdf/keip105.pdf", SubjectId: 5, ClassId: 10, IsCompleted: false },
  { NotesId: "notes_11", Title: "Perimeter and Area", Content: "https://ncert.nic.in/textbook/pdf/hmje103.pdf", SubjectId: 1, ClassId: 7, IsCompleted: true },
  { NotesId: "notes_12", Title: "Respiration in Organisms", Content: "https://ncert.nic.in/textbook/pdf/hbsc108.pdf", SubjectId: 2, ClassId: 7, IsCompleted: false },
  { NotesId: "notes_13", Title: "Parts of Speech", Content: "https://ncert.nic.in/textbook/pdf/henh103.pdf", SubjectId: 3, ClassId: 8, IsCompleted: false },
  { NotesId: "notes_14", Title: "Democracy and Rights", Content: "https://ncert.nic.in/textbook/pdf/hssh104.pdf", SubjectId: 4, ClassId: 8, IsCompleted: true },
  { NotesId: "notes_15", Title: "Internet Safety", Content: "https://ncert.nic.in/textbook/pdf/keip103.pdf", SubjectId: 5, ClassId: 7, IsCompleted: true },
  { NotesId: "notes_16", Title: "Polynomials", Content: "https://ncert.nic.in/textbook/pdf/hmje104.pdf", SubjectId: 1, ClassId: 8, IsCompleted: false },
  { NotesId: "notes_17", Title: "Motion and Force", Content: "https://ncert.nic.in/textbook/pdf/hbsc109.pdf", SubjectId: 2, ClassId: 9, IsCompleted: true },
  { NotesId: "notes_18", Title: "Essay Writing", Content: "https://ncert.nic.in/textbook/pdf/henh105.pdf", SubjectId: 3, ClassId: 9, IsCompleted: true },
  { NotesId: "notes_19", Title: "World Wars Overview", Content: "https://ncert.nic.in/textbook/pdf/hssh105.pdf", SubjectId: 4, ClassId: 10, IsCompleted: false },
  { NotesId: "notes_20", Title: "Programming Basics", Content: "https://ncert.nic.in/textbook/pdf/keip106.pdf", SubjectId: 5, ClassId: 9, IsCompleted: true }
];


    // ---------- QUIZZES ----------
  // ---------- QUIZZES ----------
// ---------- QUIZZES ----------
const quizzes = [
  { QuizId: "quiz_1", QuizName: "Geometry Basics", SubjectId: 1, ClassId: 7 },         // Mathematics
  { QuizId: "quiz_2", QuizName: "Algebra Fun", SubjectId: 1, ClassId: 8 },             // Mathematics
  { QuizId: "quiz_3", QuizName: "Human Body", SubjectId: 2, ClassId: 8 },              // Science
  { QuizId: "quiz_4", QuizName: "Planets & Universe", SubjectId: 2, ClassId: 9 },      // Science
  { QuizId: "quiz_5", QuizName: "Parts of Speech", SubjectId: 3, ClassId: 7 },         // English Grammar
  { QuizId: "quiz_6", QuizName: "Tenses and Verbs", SubjectId: 3, ClassId: 8 },        // English Grammar
  { QuizId: "quiz_7", QuizName: "Indian History", SubjectId: 4, ClassId: 8 },          // Social Studies
  { QuizId: "quiz_8", QuizName: "World Geography", SubjectId: 4, ClassId: 9 },         // Social Studies
  { QuizId: "quiz_9", QuizName: "Computer Fundamentals", SubjectId: 5, ClassId: 9 },   // Computer Science
  { QuizId: "quiz_10", QuizName: "Programming Basics", SubjectId: 5, ClassId: 10 },    // Computer Science
];


    // ---------- QUESTIONS & OPTIONS ----------
   const questions = [
  { QuestionId: 1, QuizId: "quiz_1", QuestionText: "What is the sum of the angles in a triangle?" },
  { QuestionId: 2, QuizId: "quiz_1", QuestionText: "How many sides does a square have?" },
  { QuestionId: 3, QuizId: "quiz_2", QuestionText: "Which organ pumps blood in the human body?" },
  { QuestionId: 4, QuizId: "quiz_2", QuestionText: "What is the largest organ in the human body?" },
  { QuestionId: 5, QuizId: "quiz_3", QuestionText: "What is a noun?" },
  { QuestionId: 6, QuizId: "quiz_3", QuestionText: "What is an adjective?" },
  { QuestionId: 7, QuizId: "quiz_4", QuestionText: "Who is known as the Father of the Nation in India?" },
  { QuestionId: 8, QuizId: "quiz_4", QuestionText: "In which year did India get independence?" },
  { QuestionId: 9, QuizId: "quiz_5", QuestionText: "What does CPU stand for?" },
  { QuestionId: 10, QuizId: "quiz_5", QuestionText: "Which device is used to input data into a computer?" },
  { QuestionId: 11, QuizId: "quiz_6", QuestionText: "What planet is known as the Red Planet?" },
  { QuestionId: 12, QuizId: "quiz_6", QuestionText: "Which planet is closest to the sun?" },
  { QuestionId: 13, QuizId: "quiz_7", QuestionText: "What gas do plants release during photosynthesis?" },
  { QuestionId: 14, QuizId: "quiz_7", QuestionText: "What part of the plant conducts photosynthesis?" },
  { QuestionId: 15, QuizId: "quiz_8", QuestionText: "Who wrote the national anthem of India?" },
  { QuestionId: 16, QuizId: "quiz_8", QuestionText: "Who was the first President of India?" },
  { QuestionId: 17, QuizId: "quiz_9", QuestionText: "What is H2O commonly known as?" },
  { QuestionId: 18, QuizId: "quiz_9", QuestionText: "At what temperature does water freeze?" },
  { QuestionId: 19, QuizId: "quiz_10", QuestionText: "Which is the largest ocean on Earth?" },
  { QuestionId: 20, QuizId: "quiz_10", QuestionText: "What is the capital of Japan?" },
];

   const options = [
  { OptionId: 1, QuestionId: 1, Option: "90°", IsCorrect: false },
  { OptionId: 2, QuestionId: 1, Option: "180°", IsCorrect: true },
  { OptionId: 3, QuestionId: 2, Option: "3", IsCorrect: false },
  { OptionId: 4, QuestionId: 2, Option: "4", IsCorrect: true },
  { OptionId: 5, QuestionId: 3, Option: "Heart", IsCorrect: true },
  { OptionId: 6, QuestionId: 3, Option: "Lungs", IsCorrect: false },
  { OptionId: 7, QuestionId: 4, Option: "Skin", IsCorrect: true },
  { OptionId: 8, QuestionId: 4, Option: "Brain", IsCorrect: false },
  { OptionId: 9, QuestionId: 5, Option: "Naming word", IsCorrect: true },
  { OptionId: 10, QuestionId: 5, Option: "Action word", IsCorrect: false },
  { OptionId: 11, QuestionId: 6, Option: "Describing word", IsCorrect: true },
  { OptionId: 12, QuestionId: 6, Option: "Doing word", IsCorrect: false },
  { OptionId: 13, QuestionId: 7, Option: "Mahatma Gandhi", IsCorrect: true },
  { OptionId: 14, QuestionId: 7, Option: "Jawaharlal Nehru", IsCorrect: false },
  { OptionId: 15, QuestionId: 8, Option: "1947", IsCorrect: true },
  { OptionId: 16, QuestionId: 8, Option: "1950", IsCorrect: false },
  { OptionId: 17, QuestionId: 9, Option: "Central Processing Unit", IsCorrect: true },
  { OptionId: 18, QuestionId: 9, Option: "Computer Personal Unit", IsCorrect: false },
  { OptionId: 19, QuestionId: 10, Option: "Keyboard", IsCorrect: true },
  { OptionId: 20, QuestionId: 10, Option: "Monitor", IsCorrect: false },
  { OptionId: 21, QuestionId: 11, Option: "Mars", IsCorrect: true },
  { OptionId: 22, QuestionId: 11, Option: "Venus", IsCorrect: false },
  { OptionId: 23, QuestionId: 12, Option: "Mercury", IsCorrect: true },
  { OptionId: 24, QuestionId: 12, Option: "Earth", IsCorrect: false },
  { OptionId: 25, QuestionId: 13, Option: "Oxygen", IsCorrect: true },
  { OptionId: 26, QuestionId: 13, Option: "Carbon Dioxide", IsCorrect: false },
  { OptionId: 27, QuestionId: 14, Option: "Leaf", IsCorrect: true },
  { OptionId: 28, QuestionId: 14, Option: "Root", IsCorrect: false },
  { OptionId: 29, QuestionId: 15, Option: "Rabindranath Tagore", IsCorrect: true },
  { OptionId: 30, QuestionId: 15, Option: "Mahatma Gandhi", IsCorrect: false },
  { OptionId: 31, QuestionId: 16, Option: "Dr. Rajendra Prasad", IsCorrect: true },
  { OptionId: 32, QuestionId: 16, Option: "Sardar Patel", IsCorrect: false },
  { OptionId: 33, QuestionId: 17, Option: "Water", IsCorrect: true },
  { OptionId: 34, QuestionId: 17, Option: "Oxygen", IsCorrect: false },
  { OptionId: 35, QuestionId: 18, Option: "0°C", IsCorrect: true },
  { OptionId: 36, QuestionId: 18, Option: "100°C", IsCorrect: false },
  { OptionId: 37, QuestionId: 19, Option: "Pacific Ocean", IsCorrect: true },
  { OptionId: 38, QuestionId: 19, Option: "Indian Ocean", IsCorrect: false },
  { OptionId: 39, QuestionId: 20, Option: "Tokyo", IsCorrect: true },
  { OptionId: 40, QuestionId: 20, Option: "Osaka", IsCorrect: false },
];

    // ---------- PROGRESS ----------
const progress = [
  { StudentId: 1, ContentType: "note", ContentId: "notes_1", Score: null },
  { StudentId: 1, ContentType: "flashcard", ContentId: "flashcard_3", Score: null },
  { StudentId: 1, ContentType: "quiz", ContentId: "quiz_2", Score: 8 },

  { StudentId: 2, ContentType: "note", ContentId: "notes_4", Score: null },
  { StudentId: 2, ContentType: "flashcard", ContentId: "flashcard_7", Score: null },
  { StudentId: 2, ContentType: "quiz", ContentId: "quiz_5", Score: 9 },

  { StudentId: 3, ContentType: "note", ContentId: "notes_8", Score: null },
  { StudentId: 3, ContentType: "quiz", ContentId: "quiz_1", Score: 7 },
  { StudentId: 3, ContentType: "flashcard", ContentId: "flashcard_5", Score: null },

  { StudentId: 4, ContentType: "note", ContentId: "notes_3", Score: null },
  { StudentId: 4, ContentType: "quiz", ContentId: "quiz_4", Score: 6 },
  { StudentId: 4, ContentType: "flashcard", ContentId: "flashcard_1", Score: null },

  { StudentId: 5, ContentType: "quiz", ContentId: "quiz_3", Score: 10 },
  { StudentId: 5, ContentType: "note", ContentId: "notes_7", Score: null },
  { StudentId: 5, ContentType: "flashcard", ContentId: "flashcard_10", Score: null },

  { StudentId: 1, ContentType: "quiz", ContentId: "quiz_8", Score: 5 },
  { StudentId: 1, ContentType: "note", ContentId: "notes_5", Score: null },
  { StudentId: 1, ContentType: "quiz", ContentId: "quiz_6", Score: 9 },

  { StudentId: 2, ContentType: "flashcard", ContentId: "flashcard_2", Score: null },
  { StudentId: 2, ContentType: "note", ContentId: "notes_10", Score: null },
  { StudentId: 2, ContentType: "quiz", ContentId: "quiz_7", Score: 8 },

  { StudentId: 3, ContentType: "flashcard", ContentId: "flashcard_9", Score: null },
  { StudentId: 3, ContentType: "note", ContentId: "notes_9", Score: null },
  { StudentId: 3, ContentType: "quiz", ContentId: "quiz_9", Score: 7 },

  { StudentId: 4, ContentType: "flashcard", ContentId: "flashcard_6", Score: null },
  { StudentId: 4, ContentType: "note", ContentId: "notes_2", Score: null },
  { StudentId: 4, ContentType: "quiz", ContentId: "quiz_10", Score: 10 },

  { StudentId: 5, ContentType: "flashcard", ContentId: "flashcard_4", Score: null },
];


  const quizQuestion = [
  { QuizId: "quiz_1", QuestionId: 1 },
  { QuizId: "quiz_1", QuestionId: 2 },
  { QuizId: "quiz_2", QuestionId: 3 },
  { QuizId: "quiz_2", QuestionId: 4 },
  { QuizId: "quiz_3", QuestionId: 5 },
  { QuizId: "quiz_3", QuestionId: 6 },
  { QuizId: "quiz_4", QuestionId: 7 },
  { QuizId: "quiz_4", QuestionId: 8 },
  { QuizId: "quiz_5", QuestionId: 9 },
  { QuizId: "quiz_5", QuestionId: 10 },
  { QuizId: "quiz_6", QuestionId: 11 },
  { QuizId: "quiz_6", QuestionId: 12 },
  { QuizId: "quiz_7", QuestionId: 13 },
  { QuizId: "quiz_7", QuestionId: 14 },
  { QuizId: "quiz_8", QuestionId: 15 },
  { QuizId: "quiz_8", QuestionId: 16 },
  { QuizId: "quiz_9", QuestionId: 17 },
  { QuizId: "quiz_9", QuestionId: 18 },
  { QuizId: "quiz_10", QuestionId: 19 },
  { QuizId: "quiz_10", QuestionId: 20 },
];


let count = 1;
    // ---------- INSERT DATA ----------
    for (const cls of classes) await setDoc(doc(collection(db, "Classes"), String(cls.ClassId)), cls);
    for (const sub of subjects) await setDoc(doc(collection(db, "Subjects"), String(sub.SubjectId)), sub);
    for (const stu of students) await setDoc(doc(collection(db, "Students"), String(stu.StudentId)), stu);
    for (const fl of flashcards) await setDoc(doc(collection(db, "Flashcards"), fl.FlashcardId), fl);
    for (const note of notes) await setDoc(doc(collection(db, "Notes"), note.NotesId), note);
    for (const quiz of quizzes) await setDoc(doc(collection(db, "Quizzes"), quiz.QuizId), quiz);
    for (const q of questions) await setDoc(doc(collection(db, "Questions"), String(q.QuestionId)), q);
    for (const o of options) await setDoc(doc(collection(db, "Options"), String(o.OptionId)), o);

for (const p of progress) {
  const docRef = doc(db, `Students/${p.StudentId}/Progress`, String(count));
  await setDoc(docRef, {
    ContentType: p.ContentType,
    ContentId: p.ContentId,
    Score: p.Score,
  });

  console.log(`✅ Saved progress for Student ${p.StudentId} with ID:`, docRef.id);
  count++;
}

console.log("🎯 All progress saved successfully!");

    for (const qq of quizQuestion) {
      // 🔹 create custom ID like quiz_1_1
      const docId = `${qq.QuizId}_${qq.QuestionId}`;
      await setDoc(doc(collection(db, "QuizQuestion"), docId), qq);
    }
  } catch (error) {
    console.error("❌ Error seeding Firestore:", error);
  }
}
