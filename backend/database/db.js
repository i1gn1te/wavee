const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, 'wavee.db');
const SCHEMA_PATH = path.join(__dirname, 'schema.sql');

function initDatabase() {
  const db = new Database(DB_PATH);
  
  db.pragma('foreign_keys = ON');
  
  const schema = fs.readFileSync(SCHEMA_PATH, 'utf8');
  db.exec(schema);
  
  console.log('Database initialized');
  return db;
}

let dbInstance = null;

function getDatabase() {
  if (!dbInstance) {
    dbInstance = initDatabase();
  }
  return dbInstance;
}

const userQueries = {
  
  findByUsername: (username) => {
    const db = getDatabase();
    return db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  },
  
  findByEmail: (email) => {
    const db = getDatabase();
    return db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  },
  
  findById: (id) => {
    const db = getDatabase();
    return db.prepare('SELECT * FROM users WHERE id = ?').get(id);
  },
  
  create: (userData) => {
    const db = getDatabase();
    const stmt = db.prepare(`
      INSERT INTO users (username, email, password, display_name, avatar_url)
      VALUES (?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      userData.username,
      userData.email,
      userData.password,
      userData.display_name || userData.username,
      userData.avatar_url || null
    );
    return result.lastInsertRowid;
  },
  
  updatePassword: (userId, hashedPassword) => {
    const db = getDatabase();
    const stmt = db.prepare('UPDATE users SET password = ? WHERE id = ?');
    return stmt.run(hashedPassword, userId);
  },

  updateProfile: (userId, data) => {
    const db = getDatabase();
    const updates = [];
    const values = [];
    
    if (data.display_name !== undefined) {
      updates.push('display_name = ?');
      values.push(data.display_name);
    }
    if (data.email !== undefined) {
      updates.push('email = ?');
      values.push(data.email);
    }
    
    if (updates.length === 0) return;
    
    values.push(userId);
    const stmt = db.prepare(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`);
    return stmt.run(...values);
  },

  deleteUser: (userId) => {
    const db = getDatabase();
    const stmt = db.prepare('DELETE FROM users WHERE id = ?');
    return stmt.run(userId);
  },

  deleteUserReviews: (userId) => {
    const db = getDatabase();
    const stmt = db.prepare('DELETE FROM track_reviews WHERE user_id = ?');
    return stmt.run(userId);
  }
};

const reviewQueries = {
  
  getUserReviews: (userId) => {
    const db = getDatabase();
    return db.prepare(`
      SELECT * FROM track_reviews 
      WHERE user_id = ? 
      ORDER BY created_at DESC
    `).all(userId);
  },
  
  getTrackReviews: (trackId) => {
    const db = getDatabase();
    return db.prepare(`
      SELECT tr.*, u.display_name, u.avatar_url 
      FROM track_reviews tr
      JOIN users u ON tr.user_id = u.id
      WHERE tr.track_id = ?
      ORDER BY tr.created_at DESC
    `).all(trackId);
  },
  
  findUserReviewForTrack: (userId, trackId) => {
    const db = getDatabase();
    return db.prepare(`
      SELECT * FROM track_reviews 
      WHERE user_id = ? AND track_id = ?
    `).get(userId, trackId);
  },
  
  create: (reviewData) => {
    const db = getDatabase();
    const stmt = db.prepare(`
      INSERT INTO track_reviews (user_id, track_id, rating, comment)
      VALUES (?, ?, ?, ?)
    `);
    const result = stmt.run(
      reviewData.user_id,
      reviewData.track_id,
      reviewData.rating,
      reviewData.comment || null
    );
    return result.lastInsertRowid;
  },
  
  update: (reviewId, userId, rating, comment) => {
    const db = getDatabase();
    const stmt = db.prepare(`
      UPDATE track_reviews 
      SET rating = ?, comment = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ? AND user_id = ?
    `);
    return stmt.run(rating, comment, reviewId, userId);
  },
  
  delete: (reviewId, userId) => {
    const db = getDatabase();
    const stmt = db.prepare('DELETE FROM track_reviews WHERE id = ? AND user_id = ?');
    return stmt.run(reviewId, userId);
  },

  countByUser: (userId) => {
    const db = getDatabase();
    return db.prepare('SELECT COUNT(*) as count FROM track_reviews WHERE user_id = ?').get(userId);
  },
  
  getAverageRatingByUser: (userId) => {
    const db = getDatabase();
    return db.prepare('SELECT AVG(rating) as average FROM track_reviews WHERE user_id = ?').get(userId);
  }
};

module.exports = { 
  getDatabase, 
  userQueries, 
  reviewQueries 
};