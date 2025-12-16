const { capitalizeWords, filterActiveUsers, logAction } = require('../index');

// Test capitalizeWords
describe('capitalizeWords', () => {
  test('capitalizes each word', () => {
    expect(capitalizeWords('hello world')).toBe('Hello World');
  });

  test('returns empty string if input is empty', () => {
    expect(capitalizeWords('')).toBe('');
  });

  test('capitalizes single-word strings', () => {
    expect(capitalizeWords('hello')).toBe('Hello');
  });
});

// Test filterActiveUsers
describe('filterActiveUsers', () => {
  test('filters active users from mixed array', () => {
    const users = [{ name: 'Alice', active: true }, { name: 'Bob', active: false }];
    expect(filterActiveUsers(users)).toEqual([{ name: 'Alice', active: true }]);
  });

  test('returns empty array if all users inactive', () => {
    const users = [{ name: 'Alice', active: false }];
    expect(filterActiveUsers(users)).toEqual([]);
  });
});

// Test logAction
describe('logAction', () => {
  test('logs action with username', () => {
    console.log = jest.fn();
    logAction('login', 'Alice');
    expect(console.log).toHaveBeenCalled();
  });

  test('handles missing action or username', () => {
    console.log = jest.fn();
    logAction('', '');
    expect(console.log).toHaveBeenCalledWith('Error: Action and username are required.');
  });
});
