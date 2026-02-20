# Backend API Documentation

## Overview
Resume Analyzer Backend is a Node.js/Express API that handles resume file uploads, parsing, and analysis.

## Environment Setup

Create `.env` file in the backend directory:
```env
PORT=5000
NODE_ENV=development
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880
```

## Dependencies

### Production
- **express**: Web framework
- **cors**: Cross-Origin Resource Sharing
- **multer**: File upload handling
- **pdf-parse**: PDF text extraction
- **mammoth**: DOCX text extraction
- **dotenv**: Environment variable management

### Development
- **nodemon**: Auto-restart on file changes

## Installation & Running

```bash
npm install
npm run dev    # Development with auto-reload
npm start      # Production
```

## Project Structure

```
backend/
├── src/
│   ├── server.js              # Express app setup
│   ├── controllers/           # Business logic
│   │   ├── uploadController.js
│   │   └── analyzeController.js
│   ├── routes/                # API endpoints
│   │   ├── uploadRoutes.js
│   │   └── analyzeRoutes.js
│   ├── middleware/            # Custom middleware
│   │   └── uploadMiddleware.js
│   └── utils/                 # Helper functions
│       ├── parser.js
│       └── atsScorer.js
├── uploads/                   # Temporary upload storage
├── package.json
├── .env
└── README.md
```

## API Endpoints

### 1. Health Check
**GET** `/api/health`

Check if the server is running.

**Response:**
```json
{
  "status": "Server is running"
}
```

---

### 2. Upload Resume
**POST** `/api/upload`

Upload and parse a resume file.

**Content-Type:** `multipart/form-data`

**Parameters:**
- `resume` (file, required): PDF or DOCX file (max 5MB)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Resume uploaded and parsed successfully",
  "data": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "(555) 123-4567",
    "skills": ["JavaScript", "React", "Node.js"],
    "education": "Bachelor's in Computer Science",
    "experience": "Senior Developer at Tech Corp...",
    "projects": "E-commerce Platform built with React..."
  }
}
```

**Error Response (400/500):**
```json
{
  "success": false,
  "message": "Error description"
}
```

**Examples:**

Using cURL:
```bash
curl -X POST http://localhost:5000/api/upload \
  -F "resume=@resume.pdf"
```

Using JavaScript/Fetch:
```javascript
const formData = new FormData();
formData.append('resume', file);

fetch('http://localhost:5000/api/upload', {
  method: 'POST',
  body: formData
})
.then(res => res.json())
.then(data => console.log(data));
```

---

### 3. Analyze Resume
**POST** `/api/analyze`

Analyze parsed resume data and generate ATS score and suggestions.

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "resumeText": "John Doe\njohn@example.com...",
  "selectedRole": "Software Engineer"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "atsScore": 85,
    "atsDetails": {
      "contactInfo": true,
      "standardHeadings": true,
      "hasSkills": true,
      "hasEducation": true,
      "hasProjects": true
    },
    "roleAnalysis": {
      "role": "Software Engineer",
      "matchPercentage": 75,
      "foundKeywords": ["JavaScript", "React", "Node.js", "Git"],
      "missingKeywords": ["Python", "Java", "SQL"],
      "totalKeywords": 14,
      "matchedKeywords": 4
    },
    "suggestions": [
      "✅ Use a single-column format (ATS friendly)",
      "💡 Consider adding: Python, Java, SQL",
      "❌ Missing keywords: Testing frameworks"
    ],
    "parsedData": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "(555) 123-4567",
      "skills": ["JavaScript", "React", "Node.js"],
      "education": "Bachelor's in Computer Science",
      "experience": "Senior Developer...",
      "projects": "E-commerce Platform...",
      "fullText": "..."
    }
  }
}
```

**Error Response (400/500):**
```json
{
  "success": false,
  "message": "Resume text is required"
}
```

---

## Data Models

### Resume Data
```javascript
{
  name: string,
  email: string,
  phone: string,
  skills: array<string>,
  education: string,
  experience: string,
  projects: string,
  fullText: string
}
```

### ATS Score
```javascript
{
  score: number (0-100),
  feedback: array<string>,
  details: {
    contactInfo: boolean,
    standardHeadings: boolean,
    hasSkills: boolean,
    hasEducation: boolean,
    hasProjects: boolean
  }
}
```

### Role Analysis
```javascript
{
  role: string,
  matchPercentage: number (0-100),
  foundKeywords: array<string>,
  missingKeywords: array<string>,
  totalKeywords: number,
  matchedKeywords: number
}
```

---

## File Handling

### Supported Formats
- PDF (.pdf) - via `pdf-parse`
- DOCX (.docx) - via `mammoth`

### File Validation
- **Max Size**: 5 MB
- **Allowed MIME Types**:
  - `application/pdf`
  - `application/vnd.openxmlformats-officedocument.wordprocessingml.document`

### Upload Process
1. File received via multipart/form-data
2. Stored temporarily in `./uploads/`
3. Text extracted based on file type
4. Temporary file deleted
5. Parsed data returned to client

---

## Resume Parsing

### Extraction Methods

**extractPdfText(filePath)**
- Uses `pdf-parse` library
- Extracts all text from PDF

**extractDocxText(filePath)**
- Uses `mammoth` library
- Maintains document structure

**parseResumeData(text)**
- Extracts name (first line)
- Extracts email via regex
- Extracts phone via regex
- Extracts skills section
- Extracts education section
- Extracts experience section
- Extracts projects section

---

## ATS Scoring Logic

### Scoring Criteria

| Criteria | Points | Details |
|----------|--------|---------|
| Contact Info | 20 | Email + Phone present |
| Standard Headings | 20 | Uses standard section names |
| Skills Section | 20 | Has dedicated skills section |
| Education Section | 20 | Has education information |
| Projects Section | 20 | Has project details |

### Color Coding
- **Green (80-100)**: Excellent ATS compatibility
- **Yellow (50-79)**: Good, needs improvements
- **Red (0-49)**: Critical issues to fix

---

## Role-Specific Keywords

### Software Engineer
Java, Python, JavaScript, React, Node.js, Git, REST API, SQL, Database, Agile, GitHub, Code, Algorithm, Data Structure

### QA Engineer
Testing, Test Automation, Selenium, JUnit, TestNG, Manual Testing, Bug, QA, Regression, API Testing, Postman, Quality Assurance

### Web Developer
HTML, CSS, JavaScript, React, Vue, Webpack, Responsive, Frontend, UI, UX, NodeJS, Express, API

### Cyber Security Intern
Security, Encryption, SSL, Vulnerability, Penetration Testing, Firewall, Network, Cyber, Malware, Authentication, Linux, Windows

---

## Error Handling

All errors return consistent JSON response:
```json
{
  "success": false,
  "message": "Error description"
}
```

### Common Errors
- **400**: Bad Request (missing file, invalid format)
- **413**: Payload Too Large (file > 5MB)
- **500**: Server Error (parsing failed)

---

## Performance Considerations

- Files are automatically deleted after processing
- Regex-based parsing is fast for standard formats
- Consider caching for frequently analyzed resumes
- Rate limiting can be added for production

---

## Testing

### Test with cURL

**Upload Resume:**
```bash
curl -X POST http://localhost:5000/api/upload \
  -F "resume=@resume.pdf"
```

**Analyze Resume:**
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "resumeText": "John Doe\njohn@email.com\nSkills: JavaScript, React",
    "selectedRole": "Software Engineer"
  }'
```

---

## Deployment Notes

For production deployment:
1. Set `NODE_ENV=production`
2. Add rate limiting middleware
3. Configure CORS properly
4. Use environment variables for sensitive data
5. Implement logging
6. Add request validation
7. Consider database for history

---

## Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### CORS Issues
Ensure frontend proxy is configured in `package.json`:
```json
"proxy": "http://localhost:5000"
```
