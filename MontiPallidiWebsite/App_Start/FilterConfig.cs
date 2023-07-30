using MontiPallidiWebsite.Filters;
using System.Web.Mvc;

namespace MontiPallidiWebsite
{
    public class FilterConfig
    {
        public static void RegisterGlobalFilters(GlobalFilterCollection filters)
        {
            filters.Add(new HandleErrorAttribute());
            filters.Add(new LocalizationFilter());
        }
    }
}
