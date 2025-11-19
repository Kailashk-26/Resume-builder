# Resume Builder Website

This project is a web-based Resume Builder that uses AI to help generate professional summaries and descriptions for your resume. It consists of a React frontend and a Node.js/Express backend, with AI features powered by Gemini and OpenAI.

## Features

- Build and customize your resume easily
- AI-generated summaries and descriptions
- Secure user authentication
- Image upload support

## Tech Stack

- **Frontend:** React, Vite, Redux, Tailwind CSS
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **AI Integration:** Gemini API
- **Other:** ImageKit for image uploads

## Environment Variables

### Backend (`.env`)

- `PORT`: Port number for the server
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT authentication
- `IMAGEKIT_PRIVATE_KEY`: Private key for ImageKit
- `GEMINI_API_KEY`: API key for Gemini AI
- `BASEURL_AI`: Base URL for AI services
- `OPENAI_MODEL`: Model name for OpenAI

### Frontend (`.env`)

- `VITE_BASE_URL`: Base URL for API requests

## Getting Started

### Backend

1. Install dependencies:
   ```
   npm install
   ```
2. Create a `.env` file in the backend folder with the required variables.
3. Start the server:
   ```
   npm run server
   ```

### Frontend

1. Install dependencies:
   ```
   npm install
   ```
2. Create a `.env` file in the frontend folder with `VITE_BASE_URL`.
3. Start the development server:
   ```
   npm run dev
   ```

## Usage

- Open the frontend in your browser.
- Register or log in to start building your resume.
- Use the AI features to generate summaries and descriptions.


