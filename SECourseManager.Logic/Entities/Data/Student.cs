namespace SECourseManager.Logic.Entities.Data
{
    [Table("Students")]
    [Index(nameof(MatNumber), IsUnique = true)]
    public partial class Student : Person
    {
        [Required]
        [MaxLength(10)]
        public string MatNumber {  get; set; } = string.Empty;
    }
}
