using System.Web.Mvc;

namespace MontiPallidiWebsite.Controllers
{
    public class NotFoundController : Controller
    {
        public ActionResult Index()
        {
            return View();
        }
    }
}