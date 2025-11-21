const { connect } = require('mongoose');
const { POOL } = require('pg');
require('dotenv').config();

const pool = new POOL({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

module.exports = {
    query: (text, params) => pool.query(text, params),
};