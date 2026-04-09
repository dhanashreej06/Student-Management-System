using Microsoft.EntityFrameworkCore;
using StudentManagement.Data;
using StudentManagement.Models;

namespace StudentManagement.Repositories 
{
    public class StudentRepository : IStudentRepository
    {
        private readonly AppDbContext _context;

        public StudentRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Student>> GetAll()
            => await _context.Students.ToListAsync();

        public async Task Add(Student student)
        {
            _context.Students.Add(student);
            await _context.SaveChangesAsync();
        }

        public async Task Update(Student student)
        {
            var existingStudent = await _context.Students.FindAsync(student.Id);

            if (existingStudent == null)
                throw new Exception("Student not found");

        
            existingStudent.Name = student.Name;
            existingStudent.Email = student.Email;
            existingStudent.Age = student.Age;
            existingStudent.Course = student.Course;

            await _context.SaveChangesAsync();
        }


        public async Task Delete(int id)
        {
            var data = await _context.Students.FindAsync(id);
            _context.Students.Remove(data);
            await _context.SaveChangesAsync();
        }
    }
}
