using MontiPallidiWebsite.Models;
using System.Web.Mvc;

namespace MontiPallidiWebsite.Controllers
{
    public class NotFoundController : Controller
    {
        public ActionResult Index()
        {
            var localization = (Localization)ViewBag.Localization;
            if (localization != null )
            {
                ViewBag.Title = localization.Error.Title;
            }
            return View();
        }
    }
}