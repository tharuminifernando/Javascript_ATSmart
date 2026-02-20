# 📋 Resume Analyzer Website

A web application that analyzes resumes and provides actionable feedback on ATS (Applicant Tracking System) compatibility, structure, keywords, and improvement suggestions.

## 🎯 Features

### Core MVP Features
- **Resume Upload** - Upload PDF or DOCX files
- **Resume Parsing** - Extract name, email, phone, skills, education, experience, projects
- **ATS Score** - Get a 0-100 score based on ATS compatibility
- **Role-Based Analysis** - Select target role (Software Engineer, QA Engineer, Web Developer, Cyber Security Intern)
- **Actionable Suggestions** - Receive specific, actionable feedback

### ATS Scoring Criteria
- One-column layout (ATS friendly format)
- Standard headings (Education, Experience, Skills)
- Font consistency
- No images/tables/icons
- Keyword density matching

### Role-Based Keywords
Each role has specific keywords that are analyzed:
- **Software Engineer**: Java, Python, JavaScript, React, Node.js, Git, REST API, SQL, etc.
- **QA Engineer**: Testing, Automation, Selenium, JUnit, TestNG, Regression, etc.
- **Web Developer**: HTML, CSS, JavaScript, React, Vue, Responsive, UI/UX, etc.
- **Cyber Security Intern**: Security, Encryption, SSL, Vulnerability, Penetration Testing, etc.

## 🛠️ Tech Stack

### Backend
- **Framework**: Node.js with Express
- **Parsing**: pdf-parse, mammoth
- **File Upload**: Multer
- **API**: REST API on port 5000

### Frontend
- **Framework**: React 18
- **Styling**: CSS3
- **HTTP Client**: Axios
- **Dev Server**: React Scripts on port 3000

## 📁 Project Structure

```
Resume_Supporter/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── uploadController.js
│   │   │   └── analyzeController.js
│   │   ├── routes/
│   │   │   ├── uploadRoutes.js
│   │   │   └── analyzeRoutes.js
│   │   ├── middleware/
│   │   │   └── uploadMiddleware.js
│   │   ├── utils/
│   │   │   ├── parser.js
│   │   │   └── atsScorer.js
│   │   └── server.js
│   ├── uploads/ (generated at runtime)
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── FileUpload.js/css
│   │   │   ├── AtsScore.js/css
│   │   │   ├── RoleAnalysis.js/css
│   │   │   └── Suggestions.js/css
│   │   ├── pages/
│   │   │   ├── HomePage.js/css
│   │   │   ├── UploadPage.js/css
│   │   │   └── ResultsPage.js/css
│   │   ├── utils/
│   │   ├── App.js/css
│   │   ├── index.js/css
│   │   └── index.js
│   ├── package.json
│   └── .gitignore
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. **Install dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment** (`.env` already configured)
   ```env
   PORT=5000
   NODE_ENV=development
   UPLOAD_DIR=./uploads
   MAX_FILE_SIZE=5242880
   ```

3. **Start the server**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the development server**
   ```bash
   npm start
   ```
   App runs on `http://localhost:3000`

### Running Both Simultaneously

Open two terminals:

**Terminal 1 (Backend)**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend)**
```bash
cd frontend
npm start
```

## 📡 API Endpoints

### Upload Resume
- **POST** `/api/upload`
- **Body**: FormData with `resume` file
- **Response**: Parsed resume data (name, email, skills, etc.)

Example:
```bash
curl -X POST http://localhost:5000/api/upload \
  -F "resume=@resume.pdf"
```

### Analyze Resume
- **POST** `/api/analyze`
- **Body**: JSON with `resumeText` and optional `selectedRole`
- **Response**: ATS score, role analysis, suggestions

Example:
```json
{
  "resumeText": "John Doe...",
  "selectedRole": "Software Engineer"
}
```

## 🎨 Pages

### 1. Home Page
- Welcome screen with feature overview
- "Get Started" button to begin analysis

### 2. Upload Page
- Drag & drop resume upload
- File validation (PDF/DOCX, max 5MB)
- Role selection dropdown
- File requirements info

### 3. Results Page
- ATS score with color-coded status
- Detailed criteria checklist
- Role-specific keyword analysis
- Improvement suggestions
- Parsed resume data display

## 🧪 Testing the Application

1. Prepare a test resume (PDF or DOCX format)
2. Navigate to Home Page
3. Click "Get Started"
4. Upload your resume
5. Select a target role
6. View detailed analysis

### Sample Test Resume Content
```
John Doe
john.doe@email.com
(555) 123-4567

SUMMARY
Experienced software developer with 3+ years of experience in full-stack development.

EDUCATION
Bachelor of Science in Computer Science
State University, May 2022

SKILLS
Java, Python, JavaScript, React, Node.js, SQL, Git, REST API, Agile

EXPERIENCE
Senior Developer at Tech Corp
- Developed REST API using Node.js
- Implemented React frontend
- Managed Git repositories
- Improved application performance by 40%

PROJECTS
E-commerce Platform
- Built using React and Node.js
- Integrated Payment Gateway
- 10,000+ active users
```

## 📈 ATS Scoring Breakdown

Each section awards points:
- ✅ Contact Info (20 points)
- ✅ Standard Headings (20 points)
- ✅ Skills Section (20 points)
- ✅ Education Section (20 points)
- ✅ Projects Section (20 points)

**Total: 100 points**

### Score Interpretation
- **80-100**: ✅ Great - Resume is ATS-friendly
- **50-79**: ⚠️ Good - Some improvements needed
- **0-49**: ❌ Needs Work - Follow the red flags

## 🚀 Future Enhancements

### Phase 2
- [ ] Export analysis as PDF report
- [ ] Resume comparison (old vs new)
- [ ] Section quality checks
- [ ] Keyword heatmap visualization
- [ ] User accounts & history
- [ ] Email notifications

### Phase 3
- [ ] AI-powered suggestions
- [ ] Resume templates
- [ ] Cover letter analyzer
- [ ] Interview preparation
- [ ] Job market insights

## 🐛 Known Limitations

- Resume parsing is regex-based (works well for standard formats)
- File upload size limited to 5MB
- Role-based keywords are predefined (not AI-learned)
- Suggestions are template-based

## 💡 Tips for Best Results

1. **Use Standard Format**
   - Single column layout
   - Standard fonts (Arial, Calibri, Times New Roman)

2. **Clear Sections**
   - Use headings like "Skills", "Education", "Experience"
   - Consistent formatting

3. **Include Keywords**
   - Tailor resume for specific roles
   - Include relevant technical skills

4. **Avoid**
   - Images, tables, special characters
   - Multiple columns
   - Unusual fonts or colors

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as an academic project for resume analysis and ATS optimization.

## 📧 Support

For issues or suggestions, please create an issue in the repository.

---

**Happy Resume Analyzing! 🎉**
"# Javascript_ATSmart" 
