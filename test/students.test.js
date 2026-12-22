const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { createServer } = require('../src/server');

test('student API supports CRUD, validation, uniqueness, and persistence', async (t) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'school-students-'));
  const databasePath = path.join(directory, 'students.sqlite');
  const server = createServer({ databasePath });
  let restartedServer;
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(async () => {
    for (const activeServer of [server, restartedServer].filter(Boolean)) {
      activeServer.closeAllConnections();
      if (activeServer.listening) await new Promise((resolve) => activeServer.close(resolve));
    }
    fs.rmSync(directory, { recursive: true, force: true });
  });
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const request = (route, options) => fetch(`${baseUrl}${route}`, options);
  const payload = {
    studentId: 'S-1001',
    fullName: '  Alex Student  ',
    gradeClass: '  Grade 8A  ',
    dateOfBirth: '2012-04-15',
  };

  const created = await request('/students', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
  assert.equal(created.status, 201);
  assert.deepEqual((await created.json()).student, {
    studentId: 'S-1001', fullName: 'Alex Student', gradeClass: 'Grade 8A', dateOfBirth: '2012-04-15',
  });

  const duplicate = await request('/students', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
  assert.equal(duplicate.status, 409);

  const list = await request('/students');
  assert.equal((await list.json()).students.length, 1);
  assert.equal((await request('/students/S-1001')).status, 200);

  const invalid = await request('/students', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ...payload, dateOfBirth: '2012-02-30' }),
  });
  assert.equal(invalid.status, 400);

  const updated = await request('/students/S-1001', {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ fullName: 'Alex Updated', gradeClass: 'Grade 9A', dateOfBirth: '2012-04-15' }),
  });
  assert.equal((await updated.json()).student.fullName, 'Alex Updated');

  restartedServer = createServer({ databasePath });
  await new Promise((resolve) => restartedServer.listen(0, '127.0.0.1', resolve));
  const persisted = await fetch(`http://127.0.0.1:${restartedServer.address().port}/students/S-1001`);
  assert.equal((await persisted.json()).student.fullName, 'Alex Updated');

  const deleted = await fetch(`http://127.0.0.1:${restartedServer.address().port}/students/S-1001`, { method: 'DELETE' });
  assert.equal(deleted.status, 204);
});
