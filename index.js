// index.js

function capitalizeWords(input) {
  if (!input) return '';
  return input.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function filterActiveUsers(users) {
  return users.filter(user => user.active);
}

function logAction(action, username) {
  if (!action || !username) return console.log('Error: Action and username are required.');
  const timestamp = new Date().toISOString();
  console.log(`User ${username} performed ${action} at ${timestamp}`);
}

module.exports = { capitalizeWords, filterActiveUsers, logAction };
