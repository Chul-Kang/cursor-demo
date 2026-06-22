const { test } = require('node:test');
const assert = require('node:assert/strict');
const { extractEmails, isValidEmail, getValidEmails, normalizeEmail } = require('./email');

test('extractEmails returns emails from member objects', () => {
    const members = [
        { name: 'Alice', email: 'alice@example.com' },
        { name: 'Bob', email: 'bob@example.com' },
    ];
    assert.deepEqual(extractEmails(members), ['alice@example.com', 'bob@example.com']);
});

test('extractEmails returns empty array for non-array input', () => {
    assert.deepEqual(extractEmails(null), []);
    assert.deepEqual(extractEmails(undefined), []);
});

test('isValidEmail validates email format', () => {
    assert.equal(isValidEmail('user@example.com'), true);
    assert.equal(isValidEmail('invalid-email'), false);
    assert.equal(isValidEmail(null), false);
});

test('getValidEmails returns only valid emails', () => {
    const members = [
        { name: 'Alice', email: 'alice@example.com' },
        { name: 'Bob', email: 'not-an-email' },
        { name: 'Carol', email: 'carol@test.org' },
    ];
    assert.deepEqual(getValidEmails(members), ['alice@example.com', 'carol@test.org']);
});

test('getValidEmails returns empty array for non-array input', () => {
    assert.deepEqual(getValidEmails(null), []);
});

test('normalizeEmail trims and returns valid email', () => {
    assert.equal(normalizeEmail('  user@example.com  '), 'user@example.com');
});

test('normalizeEmail returns null for invalid input', () => {
    assert.equal(normalizeEmail('invalid-email'), null);
    assert.equal(normalizeEmail(null), null);
});
