# Frontend Documentation

## Overview
Resume Analyzer Frontend is a React application that provides a user-friendly interface for resume analysis.

## Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Installation

```bash
cd frontend
npm install
npm start
```

App opens at `http://localhost:3000`

## Project Structure

```
frontend/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/             # Reusable components
│   │   ├── FileUpload.js
│   │   ├── FileUpload.css
│   │   ├── AtsScore.js
│   │   ├── AtsScore.css
│   │   ├── RoleAnalysis.js
│   │   ├── RoleAnalysis.css
│   │   ├── Suggestions.js
│   │   └── Suggestions.css
│   ├── pages/                  # Page components
│   │   ├── HomePage.js
│   │   ├── HomePage.css
│   │   ├── UploadPage.js
│   │   ├── UploadPage.css
│   │   ├── ResultsPage.js
│   │   └── ResultsPage.css
│   ├── utils/                  # Utility functions
│   ├── App.js                  # Main App component
│   ├── App.css
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
├── package.json
└── README.md
```

## Pages & Components

### 1. HomePage Component
**File**: `src/pages/HomePage.js`

The landing page with feature overview.

**Features:**
- Hero section with title and subtitle
- 4-card feature grid
- "Get Started" button
- Information section with benefits

**Props:**
- `onStart` (function): Called when "Get Started" clicked

**Key Elements:**
- Title: "📋 Resume Analyzer"
- Features: ATS Score, Role Analysis, Smart Suggestions, Instant Results
- Info list explaining why to use the tool

---

### 2. UploadPage Component
**File**: `src/pages/UploadPage.js`

Resume upload and role selection page.

**Features:**
- File upload section (managed by FileUpload component)
- Role selection buttons
- File requirements info

**Props:**
- `onComplete` (function): Called when analysis completes

**State:**
- `selectedRole`: Currently selected job role
- `resumeData`: Parsed resume from upload

**Available Roles:**
- Software Engineer
- QA Engineer
- Web Developer
- Cyber Security Intern

---

### 3. ResultsPage Component
**File**: `src/pages/ResultsPage.js`

Analysis results and recommendations.

**Features:**
- Back button to home
- ATS Score display
- Role analysis (if role selected)
- Suggestions list
- Parsed resume data

**Props:**
- `results`: Analysis results object
- `onBack` (function): Called when "Back" button clicked

**Results Structure:**
```javascript
{
  atsScore: number,
  atsDetails: object,
  roleAnalysis: object or null,
  suggestions: array,
  parsedData: object
}
```

---

### FileUpload Component
**File**: `src/components/FileUpload.js`

Drag & drop file upload with validation.

**Features:**
- Drag & drop area
- Click to browse file
- File type validation (PDF/DOCX)
- File size validation (max 5MB)
- Upload and analyze button
- Error messages
- Loading state

**Props:**
- `onUpload` (function): Called after file upload
- `onAnalysisComplete` (function): Called after analysis
- `selectedRole` (string): Selected job role

**File Validation:**
- Accepts: PDF, DOCX
- Max size: 5 MB
- Validates before upload

**Error Handling:**
- Invalid file type
- File too large
- Upload failed
- Analysis failed

---

### AtsScore Component
**File**: `src/components/AtsScore.js`

Displays ATS score and criteria checklist.

**Features:**
- Circular score display with color coding
- Status message (Great/Good/Needs Work)
- Criteria checklist (5 items)
- ATS tips

**Props:**
- `score` (number): 0-100 ATS score
- `details` (object): Criteria checklist details

**Score Colors:**
- **Green**: 80-100 (Excellent)
- **Yellow**: 50-79 (Good)
- **Red**: 0-49 (Poor)

**Criteria Checked:**
1. Contact Info Present
2. Standard Headings
3. Skills Section
4. Education Section
5. Projects Section

---

### RoleAnalysis Component
**File**: `src/components/RoleAnalysis.js`

Role-specific keyword matching analysis.

**Features:**
- Role name display
- Match percentage bar
- Found keywords list
- Missing keywords list
- Match statistics

**Props:**
- `analysis` (object): Role analysis data

**Data Structure:**
```javascript
{
  role: string,
  matchPercentage: number,
  foundKeywords: array,
  missingKeywords: array,
  totalKeywords: number,
  matchedKeywords: number
}
```

**Keyword Display:**
- Found keywords: Green tags
- Missing keywords: Red tags
- Hover animations

---

### Suggestions Component
**File**: `src/components/Suggestions.js`

List of improvement suggestions.

**Features:**
- Suggestion cards
- Color-coded alerts
- Action items (next steps)
- Motivational footer

**Props:**
- `suggestions` (array): List of suggestion strings

**Suggestion Types:**
- Red flags (❌)
- Tips (💡)
- Best practices (✅)

---

## Component Hierarchy

```
App
├── HomePage
│   └── (displays on home state)
├── UploadPage
│   ├── (displays on upload state)
│   └── FileUpload
│       └── (handles file upload)
└── ResultsPage
    ├── (displays on results state)
    ├── AtsScore
    ├── RoleAnalysis
    ├── Suggestions
    └── (parsed data display)
```

## Styling

### Global Styles (`index.css`)
```css
* - Reset all margins and padding
body - Gradient background, font setup
code - Font family for code blocks
#root - Min height 100vh
```

### Color Scheme
- **Primary**: #667eea (purple-blue)
- **Secondary**: #764ba2 (dark purple)
- **Success**: #4caf50 (green)
- **Warning**: #ffc107 (yellow)
- **Error**: #f44336 (red)
- **Background**: Gradient (135deg)

### Responsive Design
- Mobile-first approach
- Breakpoint: 768px (tablets/desktop)
- Flexible grid layouts
- Touch-friendly buttons

## State Management

### App-level State
```javascript
- currentPage: 'home' | 'upload' | 'results'
- analysisResults: null | resultObject
```

### Page-level State
**UploadPage:**
- selectedRole: string
- resumeData: null | object

**FileUpload:**
- file: null | File
- loading: boolean
- error: null | string

## API Communication

### Axios Configuration
```javascript
import axios from 'axios';

// Base URL configured in package.json proxy
axios.post('/api/upload', formData)
axios.post('/api/analyze', { resumeText, selectedRole })
```

### Request/Response Flow

1. **Upload**: FileUpload → /api/upload (multipart/form-data)
2. **Response**: Parsed resume data
3. **Analyze**: FileUpload → /api/analyze (JSON)
4. **Response**: ATS score, role analysis, suggestions
5. **Display**: Results shown on ResultsPage

## Styling Best Practices

### Cards
```css
background: white;
padding: 30px;
border-radius: 16px;
box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
```

### Buttons
```css
padding: 12-16px;
border-radius: 8px;
transition: all 0.3s ease;
hover: transform, box-shadow
```

### Text
- Headings: #333 (dark gray)
- Body: #555-#666 (medium gray)
- Labels: #999 (light gray)

## Accessibility Considerations

- Semantic HTML
- Color contrast ratios (WCAG AA)
- Button hover states
- Error messages clear and descriptive
- Form labels associated with inputs

## Performance Optimization

- CSS modules for component isolation
- Minimize re-renders with proper state
- Image optimization not needed (icons only)
- Lazy loading can be added for routes

### Potential Improvements
```javascript
// React.memo for component memoization
const AtsScore = React.memo((props) => {
  // Component code
});

// useCallback for function memoization
const handleUpload = useCallback(() => {
  // Function code
}, [dependencies]);
```

## Build and Deployment

### Development
```bash
npm start
# Runs on localhost:3000 with hot reload
```

### Production Build
```bash
npm run build
# Creates optimized build in 'build/' folder
```

### Deployment Options
- Vercel (recommended for React)
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Heroku

---

## Troubleshooting

### Port 3000 Already in Use
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>
```

### CORS Errors
Ensure `package.json` has proxy:
```json
"proxy": "http://localhost:5000"
```

### Build Issues
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

## Browser Support
- Chrome/Edge: Latest
- Firefox: Latest
- Safari: Latest 2 versions
- Mobile browsers: Latest

---

## Future Enhancements

- [ ] Dark mode toggle
- [ ] PDF export of results
- [ ] Resume history/dashboard
- [ ] User accounts
- [ ] Mobile app
- [ ] Progressive Web App (PWA)
