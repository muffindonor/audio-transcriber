# SoundScribe

SoundScribe is our audio transcription web app, dedicated to converting podcast episodes and audio files of varying sizes to text. The app provides a transcription of the audio, a summary of the topic, timestamps for sentences, and a search feature that highlights matching words. Users can upload audio files and get them transcribed in one of three languages: English, Hebrew, and Arabic. Registered users can store their transcriptions and view them later on their Profile page. The application also includes a dark/light theme toggle and is fully responsive on both desktop and mobile devices. A star rating system collects user feedback and stores it in our database.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Database](#database)
- [Technologies](#technologies)
- [Setup and Installation](#setup-and-installation)
- [Usage](#usage)
- [Team and Contributions](#team-and-contributions)
- [License](#license)
- [Contact](#contact)

---

## Overview

SoundScribe transcribes audio files with high accuracy. Key functionalities include:
- **Audio Upload:** Users can upload and validate audio files (MP3, WAV, etc.).
- **Transcription & Summarization:** Files are sent to AssemblyAI for transcription. For English files, a summary and sentence timestamps are generated.
- **Search Functionality:** Users can search within the transcribed text, with matching words highlighted.
- **User Management:** Registration and login features enable users to save and review their transcriptions.
- **User Feedback:** A star rating system gathers and stores user feedback.

---

## Features

### Functional Requirements
- **Audio Upload:** Validate and process audio files.
- **Transcription:** Convert audio to text using speech-to-text technology.
- **Timestamping:** Automatically generate timestamps for sentences.
- **Summarization:** Create summaries for English transcriptions.
- **Search:** Highlight matching words within the transcription.
- **User Accounts:** Enable registration, login, and profile management for saved transcriptions.
- **Rating:** Allow users to rate their experience.

### Non-Functional Requirements
- **Performance:** Process and return transcription results in under two minutes for files up to 30MB.
- **Scalability:** Scale the database and deployment as needed.
- **System Availability:** Achieve 99.99% uptime with rapid recovery from issues.
- **Accessibility:** Offer a clear, responsive interface with a dark/light mode toggle.
- **Maintainability:** Utilize a modular, component-based codebase built in React.

---

## Architecture

The project is built using a modern web stack:

- **Frontend:** React for the UI, React Router for navigation, and Tailwind CSS for styling.
- **Backend:** AssemblyAI handles the transcription processing while Firebase manages user authentication and data storage.

Below is the architecture diagram illustrating the interaction between these components:

![Architecture Diagram](images/architecture.png)

---

## Project Structure

The project is organized into the following main sections:

- **UI Components:**  
  Components such as `AudioUploader`, `HighlightedText`, `TimestampDisplay`, `SearchResults`, `DarkModeToggle`, `LanguageSelector`, `Navbar`, and `StarRating` build the interactive parts of the app.

- **Page Components:**  
  Pages like `Home`, `Login`, `Register`, `Profile`, `CrewDetail`, and `About` form the main structure of the application.

- **Global Files and Utilities:**  
  The root component (`App.jsx`) sets up routing and global contexts, while various utility files handle functions like text highlighting, time formatting, and grouping words into sentences.

*Note: Detailed diagrams for file structure and component relationships are included in the project documentation.*

---

## Database

Firebase Firestore is used to manage and store user credentials, transcriptions, and ratings. The diagram below outlines the database structure and relationships:

![Database Diagram](images/database.png)

---

## Technologies

- **React:** For building the user interface.
- **React Router:** For client-side routing.
- **Tailwind CSS:** For styling and responsive design.
- **Firebase:** For user authentication and Firestore storage.
- **AssemblyAI:** For processing audio uploads and generating transcriptions.

---

## Setup and Installation

1. Run `npm install`.
2. Copy `.env.example` to `.env` and fill in your AssemblyAI API key and Firebase project settings.
3. Run `npm run dev`.

---

## Usage

    Home Page:
    Upload an audio file and select the appropriate language for transcription.

    Transcription Process:
    Once processed, the app displays the full transcription, summary, and sentence timestamps. The search function allows for quick navigation through the text.

    User Accounts:
    Register or log in to save and view your transcription history.

    Feedback:
    Rate your experience using the star rating system.

---

## Links
Live Site: https://web-podcast-transcript-oind.vercel.app/

SoundScribe was developed as part of the "טכנולוגיות אינטרנט מתקדמות - 61776 (WEB)" course.



