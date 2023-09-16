using MontiPallidiWebsite.Filters;
using System.Web.Mvc;

namespace MontiPallidiWebsite.NETFramework
{
    public class FilterConfig
    {
        public static void RegisterGlobalFilters(GlobalFilterCollection filters)
        {
            filters.Add(new LocalizationFilter());
        }
    }
}
    