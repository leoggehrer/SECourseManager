//@CodeCopy
#if ACCOUNT_ON
namespace SECourseManager.WebApi.Contracts
{
    partial interface IContextAccessor
    {
        string SessionToken { set; }
    }
}
#endif
