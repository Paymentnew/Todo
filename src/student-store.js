const { DatabaseSync } = require('node:sqlite');

class StudentStore {
  constructor(databasePath) {
    this.database = new DatabaseSync(databasePath);
    this.database.exec(`
      CREATE TABLE IF NOT EXISTS students (
        student_id TEXT PRIMARY KEY,
        full_name TEXT NOT NULL,
        grade_class TEXT NOT NULL,
        date_of_birth TEXT NOT NULL
      )
    `);
    this.statements = {
      list: this.database.prepare(
        'SELECT student_id AS studentId, full_name AS fullName, grade_class AS gradeClass, date_of_birth AS dateOfBirth FROM students ORDER BY student_id',
      ),
      get: this.database.prepare(
        'SELECT student_id AS studentId, full_name AS fullName, grade_class AS gradeClass, date_of_birth AS dateOfBirth FROM students WHERE student_id = ?',
      ),
      create: this.database.prepare(
        'INSERT INTO students (student_id, full_name, grade_class, date_of_birth) VALUES (?, ?, ?, ?)',
      ),
      update: this.database.prepare(
        'UPDATE students SET full_name = ?, grade_class = ?, date_of_birth = ? WHERE student_id = ?',
      ),
      delete: this.database.prepare('DELETE FROM students WHERE student_id = ?'),
    };
  }

  list() {
    return this.statements.list.all();
  }

  get(studentId) {
    return this.statements.get.get(studentId) ?? null;
  }

  create(student) {
    this.statements.create.run(
      student.studentId,
      student.fullName,
      student.gradeClass,
      student.dateOfBirth,
    );
    return this.get(student.studentId);
  }

  update(studentId, student) {
    const result = this.statements.update.run(
      student.fullName,
      student.gradeClass,
      student.dateOfBirth,
      studentId,
    );
    return Number(result.changes) === 0 ? null : this.get(studentId);
  }

  delete(studentId) {
    return Number(this.statements.delete.run(studentId).changes) > 0;
  }

  close() {
    this.database.close();
  }
}

module.exports = { StudentStore };
