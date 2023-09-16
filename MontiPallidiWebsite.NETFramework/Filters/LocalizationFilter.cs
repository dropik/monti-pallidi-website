using MontiPallidiWebsite.Models;
using Newtonsoft.Json;
using System.Web;
using System.Web.Mvc;

namespace MontiPallidiWebsite.Filters
{
    public class LocalizationFilter : ActionFilterAttribute
    {
        private const string LOCALE_PATH = "~/l10n/{0}.json";
        private const string DEFAULT_LOCALE = "it";

        public override void OnActionExecuting(ActionExecutingContext filterContext)
        {
            var httpContext = filterContext.HttpContext;
            var path = httpContext.Request.Path;
            var pathParts = (path ?? "").Split(new[] { '/' }, System.StringSplitOptions.RemoveEmptyEntries);
            string locale = pathParts.Length > 0 ? pathParts[0] : "";
            if (!IsLocaleValid(locale, httpContext))
            {
                locale = DEFAULT_LOCALE;
            }

            var localization = new Localization();
            using (var sr = System.IO.File.OpenText(httpContext.Server.MapPath(string.Format(LOCALE_PATH, locale))))
            {
                var json = sr.ReadToEnd();
                localization = JsonConvert.DeserializeObject<Localization>(json);
            }
            filterContext.Controller.ViewBag.Localization = localization;

            base.OnActionExecuting(filterContext);
        }

        private bool IsLocaleValid(string locale, HttpContextBase httpContext)
        {
            return locale != null && System.IO.File.Exists(httpContext.Server.MapPath(string.Format(LOCALE_PATH, locale)));
        }
    }
}