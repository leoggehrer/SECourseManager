namespace SECourseManager.Logic.Entities.Data
{
    [Table("Lecturers")]
    [Index(nameof(PersonalNumber), IsUnique = true)]
    public partial class Lecturer : Person
    {
        [Required]
        [MaxLength(10)]
        public string PersonalNumber { get; set; } = string.Empty;
    }
}
