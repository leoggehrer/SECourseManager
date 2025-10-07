using SECourseManager.Logic.Entities.Data;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SECourseManager.Logic.Entities.App
{
    [Table("CourseXStudents")]
    [Index(nameof(CourseId), nameof(StudentId), IsUnique = true)]
    public partial class CourseXStudent : EntityObject
    {
        public IdType CourseId { get; set; }
        public IdType StudentId { get; set; }

        #region navigations
        public Course? Course { get; set; }
        public Student? Student { get; set; }
        #endregion navigation
    }
}
