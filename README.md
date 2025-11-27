# Science Fiction Stories App

This project is a simple React-based application that displays a list of science fiction stories and their detailed information using the provided APIs.

## Overview

The app fetches story data from an external API and displays it in a clean, card-based layout on the home page. When a user clicks on a story, they are taken to a details page where the story data is shown in a tabbed layout.

## Features

* Fetch and display all science fiction stories using:
  **`https://mxpertztestapi.onrender.com/api/sciencefiction`**
* Individual story details page using:
  **`https://mxpertztestapi.onrender.com/api/sciencefiction/{id}`**
* Page-1 layout: Card-based design for all stories
* Page-2 layout: Tab-based design to showcase full story details
* Images loaded through ImageKit using:
  **`https://ik.imagekit.io/dev24/{Image}`**

## Tech Stack

* **React JS**
* **React Router** for navigation
* **CSS / Tailwind / Your chosen styling**
* **Fetch / Axios** for API calls

## 📄 How It Works

### **1. Home Page (Design-1)**

* Fetch all stories from the API
* Display each story in a card
* Each card includes title, image, and short info
* Clicking a card redirects to the story details page

### **2. Details Page (Design-2)**

* Fetch data by story ID from the second API
* Display story information under three tabs:

  * **Overview**
  * **Story**
  * **Author / Extra Info** (as per your layout)

## Running the Project

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```
3. Start the development server:

   ```bash
   npm start
   ```
4. Open in browser:
   **[http://localhost:3000/](http://localhost:3000/)**

## Designs Used

* Page 1 Design: Provided Google Drive link
* Page 2 Design: Provided Google Drive link

## Submission

This project was completed as per the task requirements and is ready for review.

If you need any clarification or updates, feel free to reach out!
