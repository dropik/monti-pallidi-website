using System.Configuration;
using System.Web.Mvc;

namespace MontiPallidiWebsite.Controllers
{
    public class HomeController : Controller
    {
        public ActionResult Index()
        {
            ViewBag.MapsApiKey = ConfigurationManager.AppSettings["maps_api_key"];
            return View();
        }
    }
}
