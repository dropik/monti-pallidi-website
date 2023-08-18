using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using MontiPallidiWebsiteCore.Models;

namespace MontiPallidiWebsiteCore.Controllers
{
    public class HomeController : Controller
    {
        private readonly Secrets _secrets;

        public HomeController(IOptions<Secrets> secrets)
        {
            _secrets = secrets.Value;
        }

        public IActionResult Index()
        {
            ViewBag.RecaptchaSiteKey = _secrets.RecaptchaSiteKey;
            ViewBag.MapsApiKey = _secrets.MapsApiKey;
            var localization = (Localization)ViewBag.Localization;
            if (localization != null)
            {
                ViewBag.Title = $"Monti Pallidi - {localization.Head.Title}";
            }

            return View();
        }

        public IActionResult Error()
        {
            var localization = (Localization)ViewBag.Localization;
            if (localization != null)
            {
                ViewBag.Title = localization.Error.Title;
            }
            return View("Error");
        }
    }
}