# School Student API

A small Node.js HTTP API backed by SQLite for storing student profiles. Requires Node.js 22.13 or newer and has no third-party dependencies.

## Run

```sh
npm start
```

The API listens on port `3000` by default. Set `PORT` to change it and `STUDENT_DB_PATH` to choose the SQLite database file (defaults to `data/students.sqlite`). The data directory is created automatically.

## Student record

```json
{
  "studentId": "S-1001",
  "fullName": "Alex Student",
  "gradeClass": "Grade 8A",
  "dateOfBirth": "2012-04-15"
}
```

`studentId` is unique. Dates must be valid `YYYY-MM-DD` dates.

## Endpoints

- `GET /students` — list students
- `POST /students` — create a student (all four fields required)
- `GET /students/:studentId` — retrieve one student
- `PUT /students/:studentId` — replace profile fields (full name, grade/class, and date of birth required)
- `DELETE /students/:studentId` — delete a student

Responses use JSON. Invalid input returns `400`, a duplicate student ID returns `409`, and unknown students return `404`.

## Test

```sh
npm test
```