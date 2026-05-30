# Resume Builder - AI-Powered Resume Generator

An intelligent resume builder application that uses AI to generate professional summaries and helps users create multiple resume templates with customizable sections.

## Features

✨ **AI-Powered Summaries**
- Automatically generate professional summaries for your profile
- AI-generated summaries for work experience
- AI-powered project descriptions
- Uses Groq API for fast and efficient text generation

📋 **8 Professional Resume Templates**
- Modern
- Minimal
- Professional
- Creative
- ATS-Friendly (Applicant Tracking System optimized)
- Student
- Developer
- Executive

🎨 **Responsive Design**
- Mobile-friendly interface
- Works seamlessly on all devices
- Bootstrap 5.3.7 for beautiful UI
- Fixed footer with action buttons

👤 **User Authentication**
- Secure user registration and login
- Passport.js authentication with local strategy
- Password encryption with bcrypt
- Session management

📄 **Dynamic Resume Sections**
- Education (School, Degree, CGPA)
- Experience (Company, Duration, Technologies, Summary)
- Projects (Project Name, Description, Technologies)
- Skills
- Certifications
- Achievements
- Social Links

💾 **Resume Management**
- Save multiple resumes
- Download resumes as PDF
- Edit and update saved resumes

💡 **Loading Indicators**
- Full-screen loading overlay during resume generation
- Visual feedback for better UX

## Tech Stack

**Frontend:**
- EJS (Embedded JavaScript Templating)
- Bootstrap 5.3.7
- HTML5 & CSS3
- Vanilla JavaScript
- html2pdf.js for PDF generation

**Backend:**
- Node.js & Express.js
- MongoDB with Mongoose
- Passport.js (Authentication)
- Groq API (AI Summaries)
- bcryptjs (Password hashing)

**Tools:**
- npm (Package Manager)
- dotenv (Environment variables)

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd resume_builder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   MONGODB_URI=mongodb://localhost:27017/resume_builder
   SESSION_SECRET=your_session_secret_here
   PORT=3000
   ```

4. **Start the application**
   ```bash
   npm start
   ```
   or for development with auto-reload:
   ```bash
   npm run dev
   ```

5. **Access the application**
   Open your browser and navigate to: `http://localhost:3000`

## Usage

### Creating a Resume

1. **Sign Up / Log In**
   - Create a new account or log in to your existing account
   - Enter your email and password

2. **Start Creating**
   - Click "Create Resume" from the dashboard
   - Select your preferred template

3. **Fill Your Information**
   - Enter personal details (name, email, phone, address)
   - Select your professional role
   - Add education entries (school, degree, CGPA)
   - Add experience entries (company, duration, technologies)
   - Add projects (project name, description, technologies)
   - Add skills, certifications, and achievements
   - Add social links (LinkedIn, GitHub, Portfolio, etc.)

4. **Generate AI Summaries**
   - The app will automatically generate:
     - Professional summary based on your role and skills
     - Experience summaries for each job
     - Project descriptions for each project
   - Click submit to generate the resume

5. **Download Your Resume**
   - View your resume in the selected template
   - Click "Download PDF" to save it

### Managing Resumes

- **Dashboard** - View all your saved resumes
- **Edit** - Modify existing resumes
- **Delete** - Remove resumes you no longer need
- **Download** - Export as PDF anytime

## Project Structure

```
resume_builder/
├── app.js                 # Main Express server & API routes
├── package.json          # Project dependencies
├── .env                  # Environment variables (not in git)
├── middleware/
│   └── auth.js          # Authentication middleware
├── models/
│   ├── user.js          # User schema & model
│   └── resume.js        # Resume schema & model
├── public/
│   ├── style.css        # Global styles
│   └── js/
│       └── script.js    # Frontend JavaScript
├── views/
│   ├── dashboard.ejs    # User dashboard
│   ├── index.ejs        # Home page
│   ├── login.ejs        # Login page
│   ├── signup.ejs       # Registration page
│   ├── resume.ejs       # Resume creation form
│   ├── error.ejs        # Error page
│   ├── includes/
│   │   ├── navbar.ejs   # Navigation bar
│   │   └── footer.ejs   # Footer
│   ├── layouts/
│   │   └── boilerplate.ejs  # Base layout
│   └── templates/
│       ├── modern.ejs       # Modern template
│       ├── minimal.ejs      # Minimal template
│       ├── professional.ejs # Professional template
│       ├── creative.ejs     # Creative template
│       ├── ats.ejs          # ATS-Friendly template
│       ├── student.ejs      # Student template
│       ├── developer.ejs    # Developer template
│       └── executive.ejs    # Executive template
└── README.md            # This file
```

## API Routes

### Authentication
- `GET /` - Home page
- `POST /signup` - Register new user
- `POST /login` - Login user
- `GET /dashboard` - User dashboard (protected)

### Resume Operations
- `GET /resume/create` - Resume creation form (protected)
- `POST /resume/create` - Create and generate resume with AI summaries (protected)
- `GET /resume/:id/view` - View generated resume (protected)
- `GET /resume/:id/edit` - Edit resume form (protected)
- `POST /resume/:id/update` - Update resume (protected)
- `DELETE /resume/:id` - Delete resume (protected)

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `GROQ_API_KEY` | Groq API key for AI summaries | `gsk_xxxxxxxxxxxxx` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/resume_builder` |
| `SESSION_SECRET` | Secret key for session management | `your_secret_key` |
| `PORT` | Server port | `3000` |

## Features in Detail

### AI Summary Generation
- **Professional Summary**: Generated based on role, skills, and achievements
- **Experience Summaries**: Creates bullet points from company, role, and technologies
- **Project Summaries**: Generates descriptions from project details and technologies
- **Smart Fallback**: If AI fails, generates basic summaries automatically
- **Loading Overlay**: Visual feedback during resume generation

### Resume Templates
Each template features:
- Professional styling
- Company name and duration display in experience section
- Project names prominently displayed
- Mobile-responsive layout
- PDF download capability
- Color-coded sections (varies by template)

### Form Validation
- Required fields validation
- Email format validation
- Dynamic section addition/removal
- Real-time form feedback

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Loading overlay during resume generation
- Efficient AI API calls
- Optimized database queries
- CSS and JavaScript minification
- Responsive image handling

## Security Features

- Password hashing with bcryptjs
- Session-based authentication
- Protected API routes
- CSRF protection
- Secure session cookies
- Input validation and sanitization

## Troubleshooting

### Resume not saving
- Check MongoDB connection
- Verify database permissions
- Check application logs

### AI summaries not generating
- Verify Groq API key is valid
- Check internet connection
- Review API rate limits
- Application will use fallback summaries if AI fails

### PDF download not working
- Disable browser popup blockers
- Try a different browser
- Ensure sufficient disk space

### Mobile display issues
- Clear browser cache
- Ensure viewport meta tag is present
- Test in incognito mode

## Future Enhancements

- [ ] Multiple language support
- [ ] More resume templates
- [ ] Import from LinkedIn
- [ ] Spell check and grammar suggestions
- [ ] Cover letter generation
- [ ] Resume analytics and optimization tips
- [ ] Team collaboration features
- [ ] Export to different formats (DOCX, RTF)
- [ ] Local Ollama API integration as alternative to cloud APIs

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions, please create an issue in the repository.

## Author

Created by Vithej

---

**Happy Resume Building! 🚀**

# Server Port (optional)
PORT=3000
```

## Features in Detail

### AI Summary Generation

The app uses Google Gemini API with intelligent prompting:
- **Experience Summaries**: Generates bullet-point format with company name and accomplishments
- **Project Summaries**: Includes project name, technology stack, and features
- **Fallback Strategy**: If primary model fails, automatically tries alternative models

### Responsive Design

- **Desktop (1024px+)**: Full sidebar navigation, optimal spacing
- **Tablet (768px-1023px)**: Adjusted layouts, touch-friendly buttons
- **Mobile (320px-767px)**: Hamburger menu with dropdown, single-column forms

### Security

- Passwords hashed with bcrypt (10 salt rounds)
- Session-based authentication
- CSRF protection via Express middleware
- Protected routes requiring authentication
- Environment variables for sensitive data

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Lazy loading of templates
- Efficient EJS template rendering
- CSS Grid and Flexbox for responsive layouts
- Minified Bootstrap and Font Awesome via CDN
- Session caching for frequent users

## Troubleshooting

### Port 3000 Already in Use
```bash
# Change PORT in .env or find process using port 3000
lsof -i :3000
```

### MongoDB Connection Error
- Verify MONGODB_URI in .env
- Check MongoDB is running
- Confirm network access if using MongoDB Atlas

### Gemini API Errors
- Verify GEMINI_API_KEY is correct
- Check API quota limits
- Ensure JSON mode is enabled in API settings

### PDF Download Not Working
- Check browser's pop-up blocker
- Verify html2pdf library is loaded
- Try alternative browser

## Future Enhancements

- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Resume version history
- [ ] Collaborative resume editing
- [ ] Direct email integration
- [ ] LinkedIn profile import
- [ ] GitHub profile integration
- [ ] Advanced analytics dashboard
- [ ] Resume scoring/ATS optimization tips

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@airesumerbuilder.com or open an issue on GitHub.

## Acknowledgments

- Google Gemini API for AI-powered content generation
- Bootstrap for responsive design framework
- Font Awesome for icons
- MongoDB for database hosting
- Express.js community

---

**AI Resume Builder** - Build Professional Resumes Powered by AI ✨

Made with ❤️ for job seekers everywhere
