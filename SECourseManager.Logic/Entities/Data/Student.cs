namespace SECourseManager.Logic.Entities.Data
{
    [Table("Students")]
    [Index(nameof(MatNumber), IsUnique = true)]
    public partial class Student : EntityObject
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
        public string MatNumber {  get; set; } = string.Empty;
    }
}
