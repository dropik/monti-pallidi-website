using MontiPallidiWebsite.Models;
using System.Configuration;
using System.Web.Mvc;

namespace MontiPallidiWebsiteCore.Controllers
{
    public class HomeController : Controller
    {
        [Route("")]
        [Route("de")]
        [Route("en")]
        [Route("ru")]
        public ActionResult Index()
        {
            ViewBag.RecaptchaSiteKey = ConfigurationManager.AppSettings["RecaptchaSiteKey"];
            ViewBag.MapsApiKey = ConfigurationManager.AppSettings["MapsApiKey"];
            var localization = (Localization)ViewBag.Localization;
            if (localization != null)
            {
                ViewBag.Title = $"Monti Pallidi - {localization.Head.Title}";
            }

            return View();
        }

        [Route("error")]
        public ActionResult Error()
        {
            var localization = (Localization)ViewBag.Localization;
            if (localization != null)
            {
                ViewBag.Title = localization.Error.Title;
            }
            Response.StatusCode = 404;
            return View("Error");
        }
    }
}