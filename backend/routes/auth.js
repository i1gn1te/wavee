const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { userQueries } = require('../database/db');

// ===========================================
// REJESTRACJA
// ===========================================
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // Walidacja pól
    if (!username || !email || !password) {
      return res.status(400).json({ 
        success: false,
        error: 'Wszystkie pola są wymagane' 
      });
    }
    
    // Walidacja długości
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
    
    // Walidacja email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false,
        error: 'Nieprawidłowy format email' 
      });
    }
    
    // Sprawdź czy username istnieje
    const existingUsername = userQueries.findByUsername(username);
    if (existingUsername) {
      return res.status(400).json({ 
        success: false,
        error: 'Ta nazwa użytkownika jest już zajęta' 
      });
    }
    
    // Sprawdź czy email istnieje
    const existingEmail = userQueries.findByEmail(email);
    if (existingEmail) {
      return res.status(400).json({ 
        success: false,
        error: 'Ten email jest już zarejestrowany' 
      });
    }
    
    // Hashuj hasło
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Utwórz użytkownika
    const userId = userQueries.create({
      username,
      email,
      password: hashedPassword,
      display_name: username,
      avatar_url: null
    });
    
    const user = userQueries.findById(userId);
    
    // Zapisz sesję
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

// ===========================================
// LOGOWANIE
// ===========================================
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Walidacja
    if (!username || !password) {
      return res.status(400).json({ 
        success: false,
        error: 'Podaj nazwę użytkownika i hasło' 
      });
    }
    
    // Znajdź użytkownika
    const user = userQueries.findByUsername(username);
    
    if (!user) {
      return res.status(401).json({ 
        success: false,
        error: 'Nieprawidłowa nazwa użytkownika lub hasło' 
      });
    }
    
    // Sprawdź hasło (obsługa zarówno hasha bcrypt jak i plain text dla starych kont)
    let isValidPassword = false;
    
    if (user.password.startsWith('$2')) {
      // Hasło jest zahashowane bcrypt
      isValidPassword = await bcrypt.compare(password, user.password);
    } else {
      // Stare hasło plain text - porównaj i zaktualizuj do hash
      isValidPassword = (user.password === password);
      if (isValidPassword) {
        // Zaktualizuj hasło do hash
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
    
    // Zapisz sesję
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

// ===========================================
// WYLOGOWANIE
// ===========================================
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

// ===========================================
// AKTUALNY UŻYTKOWNIK
// ===========================================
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