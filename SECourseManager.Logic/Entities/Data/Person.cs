namespace SECourseManager.Logic.Entities.Data
{
    public abstract partial class Person : EntityObject
    {
        [MaxLength(32)]
        public string? Title { get; set; } 
        [Required]
        [MaxLength(64)]
        public string FirstName { get; set; } = string.Empty;
        [Required]
        [MaxLength(64)]
        public string LastName { get; set; } = string.Empty;
    }
}
