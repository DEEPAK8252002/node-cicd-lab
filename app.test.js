const test = require('node:test');
const assert = require('node:assert');
const { getStudentInfo } = require('./app');

// Test 1: Check student ID
test('Student ID should be 102', () => {
    const student = getStudentInfo({
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    });

    assert.strictEqual(student.id, 102);
});

// Test 2: Check student name
test('Student name should be Sara Khan', () => {
    const student = getStudentInfo({
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    });

    assert.strictEqual(student.name, 'Sara Khan');
});

// Test 3: Check course
test('Course should be Computer Science', () => {
    const student = getStudentInfo({
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    });

    assert.strictEqual(student.course, 'Computer Science');
});

// Test 4: Check semester
test('Semester should be 6', () => {
    const student = getStudentInfo({
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    });

    assert.strictEqual(student.semester, 6);
});