using MontiPallidiWebsite.Models;
using System.Configuration;
using System.Web.Mvc;

namespace MontiPallidiWebsite.Controllers
{
    public class HomeController : Controller
    {
        public ActionResult Index()
        {
            ViewBag.MapsApiKey = ConfigurationManager.AppSettings["maps_api_key"];
            var localization = (Localization)ViewBag.Localization;
            if (localization != null)
            {
                ViewBag.Title = $"Monti Pallidi - {localization.Head.Title}";
            }
            return View();
        }
    }
}
