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

			return View();
        }

        public IActionResult Error()
        {
            return View("Error");
        }
    }
}