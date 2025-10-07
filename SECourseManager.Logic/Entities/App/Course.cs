using SECourseManager.Logic.Entities.Data;

namespace SECourseManager.Logic.Entities.App
{
    [Table("Courses")]
    [Index(nameof(Title), nameof(StartDate), IsUnique = true)]
    public partial class Course : EntityObject
    {
        public IdType LecturerId { get; set; }
        [Required]
        [MaxLength(128)]
        public string Title { get; set; } = string.Empty;
        [Required]
        [MaxLength(1024)]
        public string Description { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }

        #region navigations
        public Lecturer? Lecturer { get; set; }
        #endregion navigations
    }
}
