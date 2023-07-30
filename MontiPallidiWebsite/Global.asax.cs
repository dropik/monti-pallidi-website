using hbehr.recaptcha;
using System.Configuration;
using System.Web.Http;
using System.Web.Mvc;
using System.Web.Optimization;
using System.Web.Routing;

namespace MontiPallidiWebsite
{
    public class MvcApplication : System.Web.HttpApplication
    {
        protected void Application_Start()
        {
            AreaRegistration.RegisterAllAreas();
            GlobalConfiguration.Configure(WebApiConfig.Register);
            FilterConfig.RegisterGlobalFilters(GlobalFilters.Filters);
            RouteConfig.RegisterRoutes(RouteTable.Routes);
            BundleConfig.RegisterBundles(BundleTable.Bundles);

            var siteKey = ConfigurationManager.AppSettings["recaptcha_site_key"];
            var secretKey = ConfigurationManager.AppSettings["recaptcha_secret_key"];
            ReCaptcha.Configure(siteKey, secretKey);
        }
    }
}
