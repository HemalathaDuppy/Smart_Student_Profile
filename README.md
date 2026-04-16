# 📚 Smart Student Profile

A modern React.js application for managing student profiles with an intuitive interface for viewing and editing student information.

## 🌐 Live Demo

**Local Development:** [http://localhost:5173/](http://localhost:5173/)

> The development server is currently running. Access the application at the local address above.

**Deploy to Live Hosting:**
- [Deploy on Vercel](https://vercel.com/new/clone?repository-url=https://github.com/your-username/nodejs-activity)
- [Deploy on Netlify](https://app.netlify.com/start/deploy?repository=https://github.com/your-username/nodejs-activity)
- [Deploy on GitHub Pages](https://pages.github.com/)

## Features

- **Profile Display**: View comprehensive student information in a clean, organized layout
- **Edit Profile**: Click the "Edit" button to modify student details using a form
- **Form Validation**: Real-time validation with helpful error messages
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Default Student Data**: Pre-loaded with sample student information

## Project Structure

```
src/
├── components/
│   ├── StudentProfile.jsx       # Display component for student profile
│   ├── StudentProfile.css       # Styling for profile display
│   ├── EditStudentForm.jsx      # Form component for editing student data
│   └── EditStudentForm.css      # Styling for edit form
├── data/
│   └── studentData.js           # Default student data
├── App.jsx                      # Main application component
├── App.css                      # Application-level styling
├── main.jsx                     # React entry point
├── index.css                    # Global styles
└── assets/                      # Project assets
```

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd NodeJs_Activity
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173/
```

## Usage

### View Student Profile
The application loads with a default student profile displayed. You can see:
- Student name and ID
- Contact information (email, phone)
- Academic details (major, year, GPA)
- Personal information (DOB, address)

### Edit Student Profile
1. Click the "✎ Edit" button in the top-right corner
2. Update any field in the form
3. Use dropdown for "Year of Study" selection
4. All fields are validated before saving
5. Click "💾 Save Changes" to save updates or "✕ Cancel" to discard changes

### Form Validation
The form includes validation for:
- Required fields (all fields except Date of Birth)
- Valid email format
- GPA between 0.0 and 4.0
- Non-empty text fields

## Available Scripts

### Development Mode
```bash
npm run dev
```
Runs the app in development mode with hot module reloading.

### Build for Production
```bash
npm run build
```
Builds the app for production to the `dist` folder.

### Preview Production Build
```bash
npm run preview
```
Locally preview the production build.

## Technology Stack

- **React 18**: UI library for building components
- **Vite**: Fast build tool and development server
- **CSS3**: Modern styling with flexbox and grid layouts
- **JavaScript (ES6+)**: Modern JavaScript features

## Features Overview

### StudentProfile Component
- Displays student information in a readable format
- Shows profile image, name, and student ID in header
- Organized detail sections for different information categories
- "Edit" button to switch to edit mode

### EditStudentForm Component
- Form fields for all student information
- Real-time validation with error messages
- Cancel button to discard changes
- Save button to persist changes
- Year of Study dropdown selector

### Data Management
- Default student data stored in `src/data/studentData.js`
- State management using React hooks (useState)
- View/Edit mode toggling via state

## Customization

### Modifying Default Student Data
Edit `src/data/studentData.js` to change the default student information:

```javascript
export const defaultStudent = {
  id: 1,
  name: "Your Name",
  email: "your.email@school.com",
  // ... other fields
};
```

### Styling
Each component has its own CSS file:
- Modify `StudentProfile.css` for profile display styles
- Modify `EditStudentForm.css` for form styles
- Modify `App.css` for overall app layout

### Adding More Fields
1. Add the field to `defaultStudent` in `studentData.js`
2. Add to the display section in `StudentProfile.jsx`
3. Add form field to `EditStudentForm.jsx`
4. Add validation if needed

## Responsive Behavior

The application is fully responsive:
- **Desktop**: Full layout with side-by-side form columns
- **Tablet**: Adjusted spacing and font sizes
- **Mobile**: Single-column layout with full-width elements

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Add multiple student profiles with navigation
- Implement data persistence (localStorage/backend API)
- Add student photo upload capability
- Implement authentication system
- Add student performance analytics
- Export profile to PDF
- Add file attachments support

## 🚀 Deployment Guide

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "New Project" and import your repository
4. Vercel auto-detects Vite configuration
5. Click "Deploy" - your app will be live!

**Deployed URL Example:** `https://your-project-name.vercel.app`

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Visit [netlify.com](https://netlify.com)
3. Click "New site from Git" or drag `dist` folder
4. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Deploy!

**Deployed URL Example:** `https://your-project-name.netlify.app`

### Deploy to GitHub Pages

1. Update `vite.config.js` with your repository name
2. Build the project:
```bash
npm run build
```

3. Push `dist` folder to `gh-pages` branch
4. Enable GitHub Pages in repository settings

**Deployed URL Example:** `https://your-username.github.io/nodejs-activity`

### Environment Setup

For production deployment, consider:
- Using environment variables for API endpoints
- Implementing backend API for data persistence
- Adding authentication for multi-user support

## License

This project is open source and available under the MIT License.

## Author

Created as part of the Node.js Activity Project

---

For more information about Vite and React, visit:
- [Vite Documentation](https://vite.dev/)
- [React Documentation](https://react.dev/)
