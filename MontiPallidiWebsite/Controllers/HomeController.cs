using MontiPallidiWebsite.Models;
using Newtonsoft.Json;
using System.Configuration;
using System.Globalization;
using System.Linq;
using System.Web.Mvc;

namespace MontiPallidiWebsite.Controllers
{
    public class HomeController : Controller
    {
        private const string LOCALE_PATH = "~/l10n/{0}.json";
        private const string DEFAULT_LOCALE = "it";
        private const string LOCALE_COOKIE = "locale";
        private const string SITE_KEY_CONFIG = "recaptcha_site_key";

        public ActionResult Index(string locale)
        {
            locale = DeduceLocale(locale);
            HttpContext.Response.SetCookie(new System.Web.HttpCookie(LOCALE_COOKIE, locale));

            var localization = new Localization();
            using (var sr = System.IO.File.OpenText(Server.MapPath(string.Format(LOCALE_PATH, locale))))
            {
                var json = sr.ReadToEnd();
                localization = JsonConvert.DeserializeObject<Localization>(json);
            }

            ViewBag.Localization = localization;
            ViewBag.SiteKey = ConfigurationManager.AppSettings[SITE_KEY_CONFIG];

            return View();
        }

        private string DeduceLocale(string locale)
        {
            if (IsLocaleValid(locale))
            {
                return locale;
            }

            locale = HttpContext.Request.Cookies[LOCALE_COOKIE]?.Value;
            if (IsLocaleValid(locale))
            {
                return locale;
            }

            var acceptLanguage = HttpContext.Request.Headers["Accept-Language"];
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
                        if (IsLocaleValid(locale))
                        {
                            return locale;
                        }
                    }
                    catch (System.Exception) { }
                }
            }

            return DEFAULT_LOCALE;
        }

        private bool IsLocaleValid(string locale)
        {
            return locale != null && System.IO.File.Exists(Server.MapPath(string.Format(LOCALE_PATH, locale)));
        }
    }
}
