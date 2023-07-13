using MontiPallidiWebsite.Models;
using System.Globalization;
using System.Linq;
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
                        if (System.IO.File.Exists(Server.MapPath($"~/l10n/{locale}.json")))
                        {
                            break;
                        }
                        else
                        {
                            locale = "it";
                        }
                    }
                    catch (System.Exception)
                    {
                        locale = "it";
                    }
                }
            }

            var localization = new Localization();

            using (var sr = System.IO.File.OpenText(Server.MapPath($"~/l10n/{locale}.json")))
            {
                var json = sr.ReadToEnd();
                localization = Newtonsoft.Json.JsonConvert.DeserializeObject<Localization>(json);
            }

            ViewBag.Localization = localization;

            return View();
        }
    }
}
