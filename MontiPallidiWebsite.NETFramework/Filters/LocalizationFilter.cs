using MontiPallidiWebsite.Models;
using Newtonsoft.Json;
using System.Globalization;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace MontiPallidiWebsite.Filters
{
    public class LocalizationFilter : ActionFilterAttribute
    {
        private const string LOCALE_PATH = "~/l10n/{0}.json";
        private const string DEFAULT_LOCALE = "it";
        private const string LOCALE_COOKIE = "locale";

        public override void OnActionExecuting(ActionExecutingContext filterContext)
        {
            var httpContext = filterContext.HttpContext;
            var path = httpContext.Request.Path;
            var pathParts = (path ?? "").Split(new[] { '/' }, System.StringSplitOptions.RemoveEmptyEntries);
            string locale = pathParts.Length > 0 ? pathParts[0] : "";
            locale = DeduceLocale(locale, httpContext);
            httpContext.Response.SetCookie(new HttpCookie(LOCALE_COOKIE, locale));

            var localization = new Localization();
            using (var sr = System.IO.File.OpenText(httpContext.Server.MapPath(string.Format(LOCALE_PATH, locale))))
            {
                var json = sr.ReadToEnd();
                localization = JsonConvert.DeserializeObject<Localization>(json);
            }
            filterContext.Controller.ViewBag.Localization = localization;

            base.OnActionExecuting(filterContext);
        }

        private string DeduceLocale(string locale, HttpContextBase httpContext)
        {
            if (IsLocaleValid(locale, httpContext))
            {
                return locale;
            }

            locale = httpContext.Request.Cookies[LOCALE_COOKIE]?.Value;
            if (IsLocaleValid(locale, httpContext))
            {
                return locale;
            }

            var acceptLanguage = httpContext.Request.Headers["Accept-Language"];
            if (acceptLanguage != null)
            {
                var foundLocales = acceptLanguage.Split(',')
                    .Select(g =>
                    {
                        var groupSplit = g.Split(new string[] { ";q=" }, System.StringSplitOptions.RemoveEmptyEntries);
                        return new
                        {
                            Locale = groupSplit[0],
                            Quality = groupSplit.Length > 1 ? double.Parse(groupSplit[1], CultureInfo.InvariantCulture) : 1,
                        };
                    })
                    .OrderByDescending(l => l.Quality);

                foreach (var foundLocale in foundLocales)
                {
                    try
                    {
                        var culture = new CultureInfo(foundLocale.Locale);
                        locale = culture.TwoLetterISOLanguageName;
                        if (IsLocaleValid(locale, httpContext))
                        {
                            return locale;
                        }
                    }
                    catch (System.Exception) { }
                }
            }

            return DEFAULT_LOCALE;
        }

        private bool IsLocaleValid(string locale, HttpContextBase httpContext)
        {
            return locale != null && System.IO.File.Exists(httpContext.Server.MapPath(string.Format(LOCALE_PATH, locale)));
        }
    }
}