using hbehr.recaptcha;
using System.Configuration;
using System.Web.Http;

namespace MontiPallidiWebsite
{
    public static class WebApiConfig
    {
        public static void Register(HttpConfiguration config)
        {
            // Servizi e configurazione dell'API Web

            // Route dell'API Web
            config.MapHttpAttributeRoutes();

            config.Routes.MapHttpRoute(
                name: "DefaultApi",
                routeTemplate: "api/{controller}/{id}",
                defaults: new { id = RouteParameter.Optional }
            );

            var siteKey = ConfigurationManager.AppSettings["recaptcha_site_key"];
            var secretKey = ConfigurationManager.AppSettings["recaptcha_secret_key"];
            ReCaptcha.Configure(siteKey, secretKey);
        }
    }
}
