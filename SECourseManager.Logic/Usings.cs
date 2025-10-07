//@CodeCopy

#if IDINT_ON
global using IdType = System.Int32;
#elif IDLONG_ON
global using IdType = System.Int64;
#elif IDGUID_ON
global using IdType = System.Guid;
#else
global using IdType = System.Int32;
#endif
global using Common = SECourseManager.Common;
global using CommonEnums = SECourseManager.Common.Enums;
global using CommonContracts = SECourseManager.Common.Contracts;
global using CommonModels = SECourseManager.Common.Models;
global using CommonModules = SECourseManager.Common.Modules;
global using SECourseManager.Common.Extensions;
global using System.ComponentModel.DataAnnotations;
global using System.ComponentModel.DataAnnotations.Schema;
global using Microsoft.EntityFrameworkCore;
global using Validator = SECourseManager.Common.Modules.Validations.Validator;

