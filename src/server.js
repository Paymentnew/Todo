const http = require('node:http');
const path = require('node:path');
const { StudentStore } = require('./student-store');

const MAX_BODY_BYTES = 16 * 1024;

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(payload));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    request.setEncoding('utf8');
    request.on('data', (chunk) => {
      body += chunk;
      if (Buffer.byteLength(body) > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('Request body is too large'), { statusCode: 413 }));
        request.destroy();
      }
    });
    request.on('end', () => {
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(Object.assign(new Error('Request body must be valid JSON'), { statusCode: 400 }));
      }
    });
    request.on('error', reject);
  });
}

function validateStudent(value, requireId) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return 'Request body must be a JSON object';
  }
  const fields = ['fullName', 'gradeClass', 'dateOfBirth'];
  if (requireId) fields.push('studentId');
  for (const field of fields) {
    if (typeof value[field] !== 'string' || value[field].trim() === '') {
      return `${field} must be a non-empty string`;
    }
  }
  if (value.dateOfBirth && !isIsoDate(value.dateOfBirth)) {
    return 'dateOfBirth must be a valid date in YYYY-MM-DD format';
  }
  return null;
}

function isIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function createServer({ databasePath = process.env.STUDENT_DB_PATH || path.join(process.cwd(), 'data', 'students.sqlite') } = {}) {
  const fs = require('node:fs');
  if (databasePath !== ':memory:') fs.mkdirSync(path.dirname(path.resolve(databasePath)), { recursive: true });
  const store = new StudentStore(databasePath);

  const server = http.createServer(async (request, response) => {
    const url = new URL(request.url, 'http://localhost');
    const segments = url.pathname.split('/').filter(Boolean);
    if (segments[0] !== 'students' || segments.length > 2) {
      sendJson(response, 404, { error: 'Not found' });
      return;
    }

    try {
      if (segments.length === 1 && request.method === 'GET') {
        sendJson(response, 200, { students: store.list() });
        return;
      }
      if (segments.length === 1 && request.method === 'POST') {
        const student = await readJson(request);
        const validationError = validateStudent(student, true);
        if (validationError) return sendJson(response, 400, { error: validationError });
        try {
          sendJson(response, 201, { student: store.create(normalizeStudent(student)) });
        } catch (error) {
          if (error.code === 'ERR_SQLITE_ERROR' && /UNIQUE constraint failed/.test(error.message)) {
            return sendJson(response, 409, { error: 'A student with this studentId already exists' });
          }
          throw error;
        }
        return;
      }
      if (segments.length === 2) {
        let studentId;
        try {
          studentId = decodeURIComponent(segments[1]);
        } catch {
          return sendJson(response, 400, { error: 'Invalid studentId encoding' });
        }
        if (request.method === 'GET') {
          const student = store.get(studentId);
          return student ? sendJson(response, 200, { student }) : sendJson(response, 404, { error: 'Student not found' });
        }
        if (request.method === 'PUT') {
          const input = await readJson(request);
          const validationError = validateStudent(input, false);
          if (validationError) return sendJson(response, 400, { error: validationError });
          const student = store.update(studentId, normalizeStudent(input));
          return student ? sendJson(response, 200, { student }) : sendJson(response, 404, { error: 'Student not found' });
        }
        if (request.method === 'DELETE') {
          return store.delete(studentId)
            ? sendJson(response, 204, {})
            : sendJson(response, 404, { error: 'Student not found' });
        }
      }
      response.setHeader('allow', segments.length === 1 ? 'GET, POST' : 'GET, PUT, DELETE');
      sendJson(response, 405, { error: 'Method not allowed' });
    } catch (error) {
      if (!response.headersSent) sendJson(response, error.statusCode || 500, { error: error.statusCode ? error.message : 'Internal server error' });
    }
  });

  server.on('close', () => store.close());
  return server;
}

function normalizeStudent(student) {
  const normalized = {
    fullName: student.fullName.trim(),
    gradeClass: student.gradeClass.trim(),
    dateOfBirth: student.dateOfBirth.trim(),
  };
  if (student.studentId !== undefined) normalized.studentId = student.studentId.trim();
  return normalized;
}

if (require.main === module) {
  const server = createServer();
  const port = Number(process.env.PORT || 3000);
  server.listen(port, () => process.stdout.write(`Student API listening on port ${port}\n`));
}

module.exports = { createServer };
