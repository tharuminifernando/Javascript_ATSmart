# Quick Start Guide

## 5-Minute Setup

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### Step 3: Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```
✅ Backend running on `http://localhost:5000`

### Step 4: Start Frontend (Terminal 2)
```bash
cd frontend
npm start
```
✅ Frontend running on `http://localhost:3000`

---

## What You Get

✅ **Upload Page**
- Drag & drop resume (PDF/DOCX)
- Select target role
- File validation

✅ **Analysis Results**
- ATS Score (0-100)
- Criteria checklist
- Role-specific keyword matching
- Actionable suggestions

✅ **Features**
- Resume parsing (name, email, skills, education, experience, projects)
- 4 role templates (Software Engineer, QA, Web Developer, Cyber Security)
- Color-coded ATS score (Green/Yellow/Red)
- Detailed feedback

---

## Sample Workflow

1. **Home Page** → Click "Get Started"
2. **Upload Page** → Select role, upload resume
3. **Results Page** → View score, suggestions, parsed data
4. **Back to Home** → Upload another resume

---

## Testing

Create a simple test resume with:
```
Your Name
email@example.com
(555) 123-4567

EDUCATION
Bachelor's Degree

EXPERIENCE
Job Title - Company Name

SKILLS
Skill 1, Skill 2, Skill 3

PROJECTS
Project Name - Description
```

Upload and analyze! 🎉

---

## File Structure Overview

```
Resume_Supporter/
├── backend/           ← Node.js/Express API
│   ├── src/          ← Source code
│   ├── uploads/      ← Temp files
│   └── package.json
├── frontend/         ← React App
│   ├── src/         ← Components & pages
│   ├── public/      ← Static files
│   └── package.json
└── README.md        ← Full documentation
```

---

## Common Issues

**Port 5000/3000 in use?**
```bash
# Windows
taskkill /PID <PID> /F

# macOS/Linux
kill -9 <PID>
```

**Dependencies not installing?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Backend/Frontend not communicating?**
Ensure both servers are running:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000`

---

## Next Steps

1. ✅ Test with sample resume
2. 📝 Try different roles
3. 💡 Check the suggestions
4. 🎨 Customize styling (CSS files)
5. 🚀 Deploy to production (see backend/frontend README)

---

**Ready? Open `http://localhost:3000` and start analyzing! 🚀**
