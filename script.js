// Flashcards data
let flashcards = [
  { question: "What is HTML?", answer: "Markup language for web pages" },
  { question: "What is CSS?", answer: "Used for styling websites" },
  { question: "What is JavaScript?", answer: "Programming language for web development" }
];

let currentIndex = 0;
let show = false;

// Display flashcard
function displayCard() {
  if (flashcards.length === 0) {
    document.getElementById("question").innerText = "No flashcards available";
    document.getElementById("answer").innerText = "";
    return;
  }

  document.getElementById("question").innerText =
    flashcards[currentIndex].question;

  document.getElementById("answer").innerText =
    flashcards[currentIndex].answer;

  document.getElementById("answer").style.display =
    show ? "block" : "none";
}

// Show / Hide answer
function toggleAnswer() {
  show = !show;
  displayCard();
}

// Next card
function nextCard() {
  if (flashcards.length === 0) return;

  currentIndex = (currentIndex + 1) % flashcards.length;
  show = false;
  displayCard();
}

// Previous card
function prevCard() {
  if (flashcards.length === 0) return;

  currentIndex =
    (currentIndex - 1 + flashcards.length) % flashcards.length;

  show = false;
  displayCard();
}

// Add flashcard
function addCard() {
  let q = document.getElementById("qInput").value;
  let a = document.getElementById("aInput").value;

  if (q === "" || a === "") {
    alert("Please enter both question and answer");
    return;
  }

  flashcards.push({ question: q, answer: a });

  document.getElementById("qInput").value = "";
  document.getElementById("aInput").value = "";

  alert("Flashcard added!");
}

// Edit flashcard
function editCard() {
  if (flashcards.length === 0) return;

  let newQ = prompt(
    "Edit Question:",
    flashcards[currentIndex].question
  );

  let newA = prompt(
    "Edit Answer:",
    flashcards[currentIndex].answer
  );

  if (newQ !== null && newA !== null) {
    flashcards[currentIndex] = {
      question: newQ,
      answer: newA
    };

    displayCard();
  }
}

// Delete flashcard
function deleteCard() {
  if (flashcards.length === 0) return;

  let confirmDelete = confirm("Are you sure you want to delete this flashcard?");

  if (confirmDelete) {
    flashcards.splice(currentIndex, 1);

    if (currentIndex >= flashcards.length) {
      currentIndex = 0;
    }

    displayCard();
  }
}

// Load first card
displayCard();