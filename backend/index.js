//Loads stuff
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { initDb } = require('./database');
const app = express();
const port = process.env.PORT || 3003;

//Lets the front-end use back-end
app.use(cors({
    origin: 'http://localhost:8080',
    credentials: true
}));

//Makes json readable
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ ok: true });
});

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { pool } = require('./database');

//Checks if the token is the same as system one
function verifyToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = decoded;
        next();
    });
}

// GETs all of the posts
app.get('/posts', verifyToken, async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM posts ORDER BY id DESC');
        return res.json(result.rows);
    } catch (err) {
        console.error('Get posts error:', err);
        return res.status(500).json({ error: 'Server error' });
    }
});

// GETs a single post
app.get('/posts/:id', verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM posts WHERE id = $1', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Post not found' });
        }
        return res.json(result.rows[0]);
    } catch (err) {
        console.error('Get post error:', err);
        return res.status(500).json({ error: 'Server error' });
    }
});

// CREATEs a post
app.post('/posts', verifyToken, async (req, res) => {
    try {
        const { body, date } = req.body;
        if (!body) {
            return res.status(400).json({ error: 'Body is required' });
        }

        const postDate = date || new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });

        const result = await pool.query(
            'INSERT INTO posts (body, date) VALUES ($1, $2) RETURNING *',
            [body, postDate]
        );
        return res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Create post error:', err);
        return res.status(500).json({ error: 'Server error' });
    }
});

// UPDATEs a post
app.put('/posts/:id', verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { body } = req.body;
        if (!body) {
            return res.status(400).json({ error: 'Body is required' });
        }

        const result = await pool.query(
            'UPDATE posts SET body = $1 WHERE id = $2 RETURNING *',
            [body, id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Post not found' });
        }
        return res.json(result.rows[0]);
    } catch (err) {
        console.error('Update post error:', err);
        return res.status(500).json({ error: 'Server error' });
    }
});

// DELETE all posts ("delete all" button)
app.delete('/posts', verifyToken, async (req, res) => {
    try {
        await pool.query('DELETE FROM posts');
        return res.json({ message: 'All posts deleted' });
    } catch (err) {
        console.error('Delete all posts error:', err);
        return res.status(500).json({ error: 'Server error' });
    }
});

// DELETE single post by id
app.delete('/posts/:id', verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            'DELETE FROM posts WHERE id = $1 RETURNING *',
            [id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Post not found' });
        }
        return res.json({ message: 'Post deleted' });
    } catch (err) {
        console.error('Delete post error:', err);
        return res.status(500).json({ error: 'Server error' });
    }
});

// Checks if user has entered previously used email or regsiters teh email and password
app.post('/signup', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
        if (existing.rows.length > 0) {
            return res.status(409).json({ error: 'Email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(
            'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email',
            [email, hashedPassword]
        );

        const user = result.rows[0];
        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        return res.status(201).json({ token, user });
    } catch (err) {
        console.error('Signup error:', err);
        return res.status(500).json({ error: 'Server error' });
    }
});

// Checks if the hash matches between user and db
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    return res.json({ token, user: { id: user.id, email: user.email } });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

//Takes care of loading the database and making in work
initDb()
    .then(() => {
        app.listen(port, () => {
            console.log(`Server listening on port ${port}`);
        });
    })
    .catch((err) => {
        console.error('Database init failed:', err);
        process.exit(1);
    });