// Simple test to check if Node.js is working
console.log('✅ Node.js is working!');
console.log('Node.js version:', process.version);
console.log('Current directory:', process.cwd());

// Test if we can require our modules
try {
  const express = require('express');
  console.log('✅ Express module loaded successfully');
} catch (error) {
  console.log('❌ Express module error:', error.message);
}

try {
  const { Sequelize } = require('sequelize');
  console.log('✅ Sequelize module loaded successfully');
} catch (error) {
  console.log('❌ Sequelize module error:', error.message);
}

console.log('Environment variables:');
console.log('NODE_ENV:', process.env.NODE_ENV || 'not set');
console.log('DB_DIALECT:', process.env.DB_DIALECT || 'not set');
