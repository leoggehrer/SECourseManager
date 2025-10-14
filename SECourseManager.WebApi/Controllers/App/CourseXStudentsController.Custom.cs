#if GENERATEDCODE_ON
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SECourseManager.WebApi.Models.Data;

namespace SECourseManager.WebApi.Controllers.App
{
    partial class CourseXStudentsController
    {
        [HttpGet("availableStudents/{id}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<Models.Data.Student>>> GetAvailableStudents(IdType id)
        {
            var courseSet = Context.CourseXStudentSet.AsNoTrackingSet();
            var courseStudentIds = await courseSet.Where(e => e.CourseId == id)
                                                  .Select(e => e.StudentId)
                                                  .ToArrayAsync();
            var studentSet = Context.StudentSet.AsNoTrackingSet();
            var availableStudents = await studentSet.Where(e => courseStudentIds.Contains(e.Id) == false)
                                                    .ToArrayAsync();

            return Ok(availableStudents.OrderBy(e => e.LastName).ThenBy(e => e.FirstName).Select(e => Student.Create(e)));
        }
    }
}
#endif