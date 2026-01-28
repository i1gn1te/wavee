const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { userQueries } = require('../database/db');

router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    if (!username || !email || !password) {
      return res.status(400).json({ 
        success: false,
        error: 'Wszystkie pola są wymagane' 
      });
    }
    
    if (username.length < 3) {
      return res.status(400).json({ 
        success: false,
        error: 'Nazwa użytkownika musi mieć minimum 3 znaki' 
      });
    }
    
    if (password.length < 4) {
      return res.status(400).json({ 
        success: false,
        error: 'Hasło musi mieć minimum 4 znaki' 
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false,
        error: 'Nieprawidłowy format email' 
      });
    }
    
    const existingUsername = userQueries.findByUsername(username);
    if (existingUsername) {
      return res.status(400).json({ 
        success: false,
        error: 'Ta nazwa użytkownika jest już zajęta' 
      });
    }
    
    const existingEmail = userQueries.findByEmail(email);
    if (existingEmail) {
      return res.status(400).json({ 
        success: false,
        error: 'Ten email jest już zarejestrowany' 
      });
    }
    

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const userId = userQueries.create({
      username,
      email,
      password: hashedPassword,
      display_name: username,
      avatar_url: null
    });
    
    const user = userQueries.findById(userId);
    
    req.session.userId = user.id;
    req.session.save((err) => {
      if (err) {
        console.error('Session save error:', err);
      }
    });
    
    res.status(201).json({
      success: true,
      message: 'Konto zostało utworzone',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        display_name: user.display_name
      }
    });
    
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Błąd serwera podczas rejestracji' 
    });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ 
        success: false,
        error: 'Podaj nazwę użytkownika i hasło' 
      });
    }
    
    const user = userQueries.findByUsername(username);
    
    if (!user) {
      return res.status(401).json({ 
        success: false,
        error: 'Nieprawidłowa nazwa użytkownika lub hasło' 
      });
    }
    
    let isValidPassword = false;
    
    if (user.password.startsWith('$2')) {

      isValidPassword = await bcrypt.compare(password, user.password);
    } else {

      isValidPassword = (user.password === password);
      if (isValidPassword) {

        const hashedPassword = await bcrypt.hash(password, 10);
        userQueries.updatePassword(user.id, hashedPassword);
      }
    }
    
    if (!isValidPassword) {
      return res.status(401).json({ 
        success: false,
        error: 'Nieprawidłowa nazwa użytkownika lub hasło' 
      });
    }

    req.session.userId = user.id;
    req.session.save((err) => {
      if (err) {
        console.error('Session save error:', err);
      }
    });
    
    res.json({
      success: true,
      message: 'Zalogowano pomyślnie',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        display_name: user.display_name
      }
    });
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Błąd serwera podczas logowania' 
    });
  }
});

router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ 
        success: false,
        error: 'Błąd podczas wylogowywania' 
      });
    }
    res.clearCookie('connect.sid');
    res.json({ 
      success: true,
      message: 'Wylogowano pomyślnie' 
    });
  });
});

router.get('/me', (req, res) => {
  if (!req.session || !req.session.userId) {
    return res.status(401).json({ 
      success: false,
      error: 'Nie zalogowany' 
    });
  }
  
  const user = userQueries.findById(req.session.userId);
  
  if (!user) {
    req.session.destroy();
    return res.status(401).json({ 
      success: false,
      error: 'Użytkownik nie istnieje' 
    });
  }
  
  res.json({
    success: true,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      display_name: user.display_name
    }
  });
});

module.exports = router;