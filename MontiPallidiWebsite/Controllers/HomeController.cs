using MontiPallidiWebsite.Models;
using System.Web.Mvc;

namespace MontiPallidiWebsite.Controllers
{
    public class HomeController : Controller
    {
        public ActionResult Index()
        {
            var acceptLanguage = HttpContext.Request.Headers["Accept-Language"];
            var locale = "it";
            if (acceptLanguage != null)
            {
                locale = acceptLanguage.Split(',')[0].Split(';')[0];

                try
                {
                    var culture = new System.Globalization.CultureInfo(locale);
                    locale = culture.TwoLetterISOLanguageName;
                }
                catch (System.Exception)
                {
                    locale = "it";
                }
            }

            var appLocalization = new AppLocalization();

            if (!System.IO.File.Exists(Server.MapPath($"~/l10n/{locale}.json")))
            {
                locale = "it";
            }

            using (var sr = System.IO.File.OpenText(Server.MapPath($"~/l10n/{locale}.json")))
            {
                var json = sr.ReadToEnd();
                appLocalization = Newtonsoft.Json.JsonConvert.DeserializeObject<AppLocalization>(json);
            }

            ViewBag.Localization = appLocalization;

            return View();
        }
    }
}
