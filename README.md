# AI Resume Optimizer

An AI-powered resume optimization tool that helps job seekers tailor their resumes to specific job descriptions. The application analyzes an uploaded resume and a target job description, then generates an ATS-friendly optimized version.

## Features

- Upload resume in PDF format
- Extract text from resumes automatically
- Submit job descriptions
- AI-powered resume optimization using OpenAI
- Generate ATS-friendly resume content
- Export optimized resume as PDF
- REST API architecture

## Tech Stack

### Backend
- Node.js
- Express.js
- OpenAI API
- PDF-Parse
- PDFKit
- Multer

### Tools
- Git
- GitHub
- Postman
- VS Code

## Project Structure

```
resume-ai-mvp/
│
├── controllers/
├── routes/
├── services/
├── templates/
├── uploads/
├── utils/
├── app.js
├── package.json
├── .env
└── README.md
```

## Installation

### Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/resume-ai-mvp.git
cd resume-ai-mvp
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file:

```env
OPENAI_API_KEY=your_api_key
PORT=5000
```

### Run the application

```bash
node app.js
```

Server runs on:

```text
http://localhost:5000
```

## API Endpoints

### Upload Resume

```http
POST /upload
```

Uploads a resume PDF and extracts text.

### Submit Job Description

```http
POST /job-description
```

Stores the target job description.

### Optimize Resume

```http
POST /optimize-resume
```

Generates ATS-friendly optimized resume content.

### Generate Resume PDF

```http
POST /generate-resume
```

Creates a downloadable PDF version of the optimized resume.

## Example Workflow

1. Upload Resume
2. Submit Job Description
3. Generate Optimized Resume
4. Download ATS-Friendly PDF

## Future Enhancements

- Support DOCX resumes
- Resume scoring system
- Multiple resume templates
- Keyword matching analytics
- User authentication
- Resume history tracking

## Author

Anusha Gunnam


- GitHub: https://github.com/anushagunnam16-commits

- LinkedIn: https://www.linkedin.com/in/anusha-gunnam-6b8899223/