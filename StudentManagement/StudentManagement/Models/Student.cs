using System.ComponentModel.DataAnnotations;
namespace StudentManagement.Models
{
    public class Student
    {
        public int Id { get; set; }
        
        [Required(ErrorMessage = "Name is required")]
        public string Name { get; set; }
        [Required(ErrorMessage = "Email is required")]
        [EmailAddress(ErrorMessage = "Invalid email format")]
        public string Email { get; set; }
        [Range(18, 90, ErrorMessage = "Age must be between 18 and 90")]
        public int Age { get; set; }

        [Required(ErrorMessage = "Course is required")]
        public string Course { get; set; }
        public DateTime CreatedDate { get; set; }
    }
}
