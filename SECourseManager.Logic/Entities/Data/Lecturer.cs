namespace SECourseManager.Logic.Entities.Data
{
    [Table("Lecturers")]
    [Index(nameof(PersonalNumber), IsUnique = true)]
    public partial class Lecturer : EntityObject
    {
        [MaxLength(32)]
        public string? Title { get; set; }
        [Required]
        [MaxLength(64)]
        public string FirstName { get; set; } = string.Empty;
        [Required]
        [MaxLength(64)]
        public string LastName { get; set; } = string.Empty;

        [Required]
        [MaxLength(10)]
        public string PersonalNumber { get; set; } = string.Empty;
    }
}
