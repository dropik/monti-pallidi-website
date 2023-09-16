using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using MontiPallidiWebsite.Common.Models;

namespace MontiPallidiWebsiteCore.Controllers
{
    [Route("")]
    public class HomeController : Controller
    {
        private readonly Secrets _secrets;

        public HomeController(IOptions<Secrets> secrets)
        {
            _secrets = secrets.Value;
        }

        [HttpGet]
        [HttpGet("it")]
        [HttpGet("de")]
        [HttpGet("en")]
        [HttpGet("ru")]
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

        [HttpGet("error")]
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