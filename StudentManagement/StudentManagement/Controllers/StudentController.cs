using Microsoft.AspNetCore.Mvc;
using StudentManagement.Models;
using StudentManagement.Services;
using Microsoft.AspNetCore.Authorization;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class StudentController : ControllerBase
{
    private readonly IStudentService _service;

    public StudentController(IStudentService service)
    {
        _service = service;
    }

    [HttpGet("ALL")]
    public async Task<IActionResult> Get()
    {
        var data = await _service.GetAll();

        return Ok(new
        {
            success = true,
            message = "Students fetched successfully",
            data = data
        });
    }

    [HttpPost("ADD")]
    public async Task<IActionResult> Add(Student student)
    {
        student.CreatedDate = DateTime.Now;

        await _service.Add(student);

        return Ok(new
        {
            success = true,
            message = "Student added successfully",
            data = student
        });
    }

    [HttpPut("UPDATE")]
    public async Task<IActionResult> Update(Student student)
    {
        await _service.Update(student);

        return Ok(new
        {
            success = true,
            message = "Student updated successfully",
            data = student
        });
    }

    [HttpDelete("DELETE/{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        await _service.Delete(id);

        return Ok(new
        {
            success = true,
            message = "Student deleted successfully"
        });
    }
}
