let express=require('express');
let app=express();
let dotenv=require('dotenv');
dotenv.config();
const Groq = require('groq-sdk');
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});
let dburl=process.env.dburl;
let secret=process.env.secret;
let User=require('./models/user');
let bodyParser=require('body-parser');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
let cors=require('cors');
app.use(cors());
let ejs=require('ejs');
app.set('view engine', 'ejs');
let path=require('path');
app.set('views', path.join(__dirname, 'views'));
let passport=require('passport');
let LocalStrategy=require('passport-local').Strategy;
let publicPath=path.join(__dirname, 'public');
app.use(express.static(publicPath));
let express_session=require('express-session');
const MongoStore=require("connect-mongo").default;

// Passport initialization will happen after session middleware is configured

// Passport Local Strategy
passport.use(new LocalStrategy({
    usernameField: 'email',
    passwordField: 'password'
}, async (email, password, done) => {
    try {
        const user = await User.findOne({ email });
        if (!user) return done(null, false, { message: 'User not found' });
        
        const isPasswordValid = await user.comparePassword(password);
        if (isPasswordValid) {
            return done(null, user);
        } else {
            return done(null, false, { message: 'Incorrect password' });
        }
    } catch (err) {
        return done(err);
    }
}));

// Serialize and deserialize user
passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (err) {
        done(err);
    }
});

let mongoose=require('mongoose');
mongoose.connect(dburl);

const store=MongoStore.create({
      mongoUrl:dburl,
      crypto:{
          secret:secret,
      },
      touchAfter:24*60*60
  });
  store.on('error',()=>{
  console.log('session store error');
  });

const sessionOptions={
    store,
    secret: secret || process.env.SESSION_SECRET || 'your-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie:{
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    }
};
app.use(express_session(sessionOptions));

// Passport initialization
app.use(passport.initialize());
app.use(passport.session());

// Middleware
const { isAuthenticated, setUserInLocals } = require('./middleware/auth');
app.use(setUserInLocals);

// Public routes (no authentication required)
app.get('/',(req,res)=>{
    res.render('index');
});

app.get('/signup',(req,res)=>{
    res.render('signup');
});

app.post('/register',(req,res)=>{
    let { email, password, confirmPassword } = req.body;
    
    // Validate inputs
    if (!email || !password) {
        return res.redirect('/signup?error=empty');
    }
    
    if (password !== confirmPassword) {
        return res.redirect('/signup?error=mismatch');
    }
    
    User.findOne({ email })
        .then((existingUser) => {
            if (existingUser) {
                return res.redirect('/signup?error=email');
            }
            
            // Create new user with hashed password
            let user = new User({ email, password });
            user.save()
                .then(() => {
                    // Log in the user after registration
                    req.login(user, (err) => {
                        if (err) {
                            return res.redirect('/login?error=server');
                        }
                        res.redirect('/dashboard');
                    });
                })
                .catch((err) => {
                    console.error(err);
                    return res.redirect('/signup?error=server');
                });
        })
        .catch((err) => {
            console.error(err);
            res.redirect('/signup?error=server');
        });
});

app.get('/login',(req,res)=>{
    res.render('login');
});

app.post('/login', passport.authenticate('local', {
    successRedirect: '/dashboard',
    failureRedirect: '/login?error=invalid'
}));

// Protected routes (authentication required)
app.get('/dashboard', isAuthenticated, (req,res)=>{
    let user = req.user;
    // Fetch saved resumes for the user
    // ...
    res.render('dashboard', { user, resumes: [] });
});

app.get('/resume/create', isAuthenticated, (req,res)=>{
    res.render('resume', { user: req.user });
});

app.post('/resume/create', isAuthenticated, (req,res)=>{
    (async () => {
        let resumeData = req.body;
        const model = "llama-3.3-70b-versatile";
        
        // Generate overall professional summary
        const summaryPrompt = `You are a professional resume writer. Generate ONLY a single, concise professional summary for a resume. Do not include any options, labels. Just write the summary itself.\n\nRole: ${resumeData.role || ''}\nSkills: ${resumeData.skills || ''}\nAchievements: ${resumeData.achievement || ''}\n\nReturn only the professional summary text, nothing else.`;
        let summary = "";
        
        try {
            const result = await groq.chat.completions.create({
                messages: [
                    { role: "user", content: summaryPrompt }
                ],
                model: model,
            });
            // Clean the response - remove any option labels or extra text
            let cleanedText = (result.choices[0].message.content || '').trim();
            // Remove "Option 1:", "Option 2:", etc.
            cleanedText = cleanedText.replace(/^(Option\s+\d+\s*[:)]\s*)?\*\*(Option\s+\d+[^*]*\*\*)?/gm, '').trim();
            // Remove any text before the first sentence
            cleanedText = cleanedText.replace(/^[^A-Za-z]*(Here[^.]*\.\s*)?/i, '').trim();
            summary = cleanedText || summary;
        } catch (err) {
            console.error('Groq API error:', err);
            // Fallback summary if API is unavailable
            const role = resumeData.role || 'Professional';
            const skills = resumeData.skills || '';
            summary = `Dedicated ${role} with expertise in ${skills || 'various technical domains'}. Driven to deliver high-quality results and contribute to organizational success.`;
        }
        
        // Generate experience summaries
        let experienceSummaries = [];
        if (resumeData.experienceCompany && resumeData.experienceCompany.length) {
            for (let i = 0; i < resumeData.experienceCompany.length; i++) {
                const expPrompt = `You are a professional resume writer. Generate ONLY an experience summary entry. Do not include options, or labels.

Return ONLY this format with no additional text:
**[Company Name]**
[2-3 sentence description of role and responsibilities]
**Key Accomplishments:**
• [Achievement 1]
• [Achievement 2]
• [Achievement 3]

Company: ${resumeData.experienceCompany[i]}
Duration: ${resumeData.experienceDuration[i]}
Technologies: ${resumeData.experienceTechnologies[i]}

Make it concise and impactful. Return ONLY the formatted summary.`;
                let expSummary = `Worked at ${resumeData.experienceCompany[i]} for ${resumeData.experienceDuration[i]}`;
                
                try {
                    const result = await groq.chat.completions.create({
                        messages: [
                            { role: "user", content: expPrompt }
                        ],
                        model: model,
                    });
                    // Clean the response - remove option labels and explanatory text
                    let cleanedExp = (result.choices[0].message.content || '').trim();
                    cleanedExp = cleanedExp.replace(/^(Option\s+\d+\s*[:)]\s*)?\*\*(Option\s+\d+[^*]*\*\*)?/gm, '').trim();
                    cleanedExp = cleanedExp.replace(/^[^*\n]*(Here[^.]*\.\s*)?/i, '').trim();
                    expSummary = cleanedExp || expSummary;
                } catch (err) {
                    console.error('Groq API error:', err);
                    // Fallback experience summary
                    expSummary = `**${resumeData.experienceCompany[i]}**\n${resumeData.experienceDuration[i]} | ${resumeData.experienceTechnologies[i]}`;
                }
                experienceSummaries.push(expSummary);
            }
        }
        
        // Generate project summaries
        let projectSummaries = [];
        if (resumeData.projectName && resumeData.projectName.length) {
            for (let i = 0; i < resumeData.projectName.length; i++) {
                const projPrompt = `You are a professional resume writer. Generate ONLY a project summary entry. Do not include  options, or labels.

Return ONLY this format with no additional text:
**[Project Name]**
[1-2 sentence description of what the project does and its purpose]
Built with: [Technologies]
**Key Features & Accomplishments:**
• [Feature/Accomplishment 1]
• [Feature/Accomplishment 2]
• [Feature/Accomplishment 3]

Project: ${resumeData.projectName[i]}
Technologies: ${resumeData.projectTechnologies[i]}
Features: ${resumeData.projectFeatures[i]}

Make it concise and impactful. Return ONLY the formatted summary.`;
                let projSummary = `${resumeData.projectName[i]} - Built using ${resumeData.projectTechnologies[i]}`;
                
                try {
                    const result = await groq.chat.completions.create({
                        messages: [
                            { role: "user", content: projPrompt }
                        ],
                        model: model,
                    });
                    // Clean the response - remove option labels and explanatory text
                    let cleanedProj = (result.choices[0].message.content || '').trim();
                    cleanedProj = cleanedProj.replace(/^(Option\s+\d+\s*[:)]\s*)?\*\*(Option\s+\d+[^*]*\*\*)?/gm, '').trim();
                    cleanedProj = cleanedProj.replace(/^[^*\n]*(Here[^.]*\.\s*)?/i, '').trim();
                    projSummary = cleanedProj || projSummary;
                } catch (err) {
                    console.error('Groq API error:', err);
                    // Fallback project summary
                    projSummary = `**${resumeData.projectName[i]}**\nBuilt with: ${resumeData.projectTechnologies[i]}\nFeatures: ${resumeData.projectFeatures[i]}`;
                }
                projectSummaries.push(projSummary);
            }
        }
        
        // Convert experience and project arrays into summary format for display
        resumeData.experience = experienceSummaries;
        resumeData.project = projectSummaries;
        
        console.log('Generated Summary:', summary)
        console.log('Generated Experience Summaries:', experienceSummaries);
        console.log('Generated Project Summaries:', projectSummaries);
        res.render(`templates/${resumeData.template}` , { summary, resumeData })
    })();
});

// Logout route
app.get('/logout', (req, res) => {
    req.logout((err) => {
        if (err) return res.status(500).send('Error logging out');
        res.redirect('/');
    });
});

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});