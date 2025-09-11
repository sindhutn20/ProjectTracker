// import express from 'express';
// import mongoose from 'mongoose';
// import cors from 'cors';
// import jwt from 'jsonwebtoken';
// import bcrypt from 'bcryptjs';
// import User from './databse/User.js';
// import Project from './databse/Project.js';

// const app = express();
// const PORT = 5175;
// const SECRET_KEY = 'yourSuperSecretKey123';

// app.use(cors());
// app.use(express.json());


// mongoose.connect('mongodb+srv://sindhu20:MsKFOm10Eke9yGlE@cluster0.aubaiwe.mongodb.net/authApp?retryWrites=true&w=majority&appName=Cluster0')
//   .then(() => console.log('MongoDB Atlas connected'))
//   .catch(err => console.error('MongoDB connection error:', err));


// app.post('/signup', async (req, res) => {
//   const { name, email, phone, password, role } = req.body; 

//   try {
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(409).json({ message: 'Email already exists' });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

  
//     const newUser = new User({ name, email, phone, password: hashedPassword, role });
//     await newUser.save();

//     res.status(201).json({ message: 'Signup successful' });
//   } catch (err) {
//     console.error("Signup error:", err);
//     res.status(500).json({ message: 'Signup failed', error: err.message });
//   }
// });


// app.post('/api', async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const user = await User.findOne({ email });
//     if (!user) return res.status(401).json({ message: 'Invalid credentials' });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    
//     const token = jwt.sign({ email: user.email, role: user.role }, SECRET_KEY, { expiresIn: '1h' });

//     res.status(200).json({ token, role: user.role, name: user.name });
//   } catch (err) {
//     res.status(500).json({ message: 'Login failed', error: err.message });
//   }
// });


// const authMiddleware = (req, res, next) => {
//   const authHeader = req.headers['authorization'];
//   if (!authHeader) return res.status(401).json({ message: 'No token provided' });

//   const token = authHeader.split(' ')[1];
//   if (!token) return res.status(401).json({ message: 'Invalid token' });

//   try {
//     const decoded = jwt.verify(token, SECRET_KEY);
//     req.user = decoded; 
//     next();
//   } catch (err) {
//     return res.status(401).json({ message: 'Invalid or expired token' });
//   }
// };


// app.get('/projects', authMiddleware, async (req, res) => {
//   try {
//     const projects = await Project.find({});
//     res.status(200).json(projects);
//   } catch (err) {
//     res.status(500).json({ message: 'Failed to fetch projects', error: err.message });
//   }
// });


// app.post('/projects', authMiddleware, async (req, res) => {
//   const { title, description } = req.body;

//   if (req.user.role !== 'Administrator') {
//     return res.status(403).json({ message: 'Only Administrators can add projects' });
//   }

//   try {
//     const newProject = new Project({
//       title,
//       description,
//       createdBy: req.user.email,
//     });
//     await newProject.save();
//     res.status(201).json(newProject);
//   } catch (err) {
//     res.status(500).json({ message: 'Failed to add project', error: err.message });
//   }
// });


// app.get('/users', async (req, res) => {
//   try {
//     const users = await User.find({}, 'name email role'); 
//     res.status(200).json(users);
//   } catch (err) {
//     res.status(500).json({ message: 'Failed to fetch users', error: err.message });
//   }
// });


// app.get('/me', authMiddleware, async (req, res) => {
//   try {
//     const user = await User.findOne({ email: req.user.email }, 'name email role');
//     if (!user) return res.status(404).json({ message: 'User not found' });

//     res.json({
//       name: user.name,
//       email: user.email,
//       role: user.role
//     });
//   } catch (err) {
//     res.status(500).json({ message: 'Failed to fetch user', error: err.message });
//   }
// });


// app.use((req, res) => res.status(404).json({ message: 'Not Found' }));

// app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));



import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

import User from './databse/User.js';
import Project from './databse/Project.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5175;
const SECRET_KEY = process.env.SECRET_KEY;

const allowedOrigins = [
  'http://localhost:5173',
  'https://project-tracker-eight-neon.vercel.app'
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);  // ✅ allow
    } else {
      callback(null, false); // ❌ deny but don’t crash
    }
  },
  credentials: true
}));

// ✅ preflight handling (must be "*" not URL!)
app.options('*', cors());
app.use(express.json());


mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log(' MongoDB Atlas connected'))
.catch(err => console.error('MongoDB connection error:', err));

// 🔐 Signup
app.post('/signup', async (req, res) => {
  const { name, email, phone, password, role } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(409).json({ message: 'Email already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, phone, password: hashedPassword, role });
    await newUser.save();

    res.status(201).json({ message: 'Signup successful' });
  } catch (err) {
    res.status(500).json({ message: 'Signup failed', error: err.message });
  }
});

// 🔐 Login
app.post('/api', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ email: user.email, role: user.role }, SECRET_KEY, { expiresIn: '1h' });
    res.status(200).json({ token, role: user.role, name: user.name });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
});

// ✅ Auth Middleware
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ message: 'No token provided' });

  const token = authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Invalid token' });

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};


app.get('/projects', authMiddleware, async (req, res) => {
  try {
    const projects = await Project.find({});
    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch projects', error: err.message });
  }
});


app.post('/projects', authMiddleware, async (req, res) => {
  const { title, description } = req.body;

  if (req.user.role !== 'Administrator') {
    return res.status(403).json({ message: 'Only Administrators can add projects' });
  }

  try {
    const newProject = new Project({ title, description, createdBy: req.user.email });
    await newProject.save();
    res.status(201).json(newProject);
  } catch (err) {
    res.status(500).json({ message: 'Failed to add project', error: err.message });
  }
});


app.get('/users', async (req, res) => {
  try {
    const users = await User.find({}, 'name email role');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch users', error: err.message });
  }
});


app.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = await User.findOne({ email: req.user.email }, 'name email role');
    if (!user) return res.status(404).json({ message: 'User not found' });

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch user', error: err.message });
  }
});


app.use((req, res) => res.status(404).json({ message: 'Not Found' }));


app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
