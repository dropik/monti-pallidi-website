using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using MontiPallidiWebsite.Common.Models;
using System.Globalization;
using System.Text.Json;

namespace MontiPallidiWebsiteCore.Filters
{
    public class LocalizationFilter : TypeFilterAttribute
    {
        public LocalizationFilter() : base(typeof(LocalizationFilterImpl)) { }

        private class LocalizationFilterImpl : IActionFilter
        {
            private const string LOCALE_PATH = "l10n/{0}.json";
            private const string DEFAULT_LOCALE = "it";
            private const string LOCALE_COOKIE = "locale";

            public void OnActionExecuted(ActionExecutedContext context) { }

            public void OnActionExecuting(ActionExecutingContext context)
            {
                var httpContext = context.HttpContext;
                var path = httpContext.Request.Path;
                var pathParts = (path.Value ?? "").Split("/", StringSplitOptions.RemoveEmptyEntries);
                string locale = pathParts.Length > 0 ? pathParts[0] : "";
                locale = DeduceLocale(locale, httpContext);
                httpContext.Response.Cookies.Append(LOCALE_COOKIE, locale);

                var localization = new Localization();
                var dir = Directory.GetCurrentDirectory();
                using (var stream = File.Open(string.Format(LOCALE_PATH, locale), FileMode.Open))
                {
                    using var reader = new StreamReader(stream);
                    var json = reader.ReadToEnd();
                    localization = JsonSerializer.Deserialize<Localization>(json, new JsonSerializerOptions
                    {
                        PropertyNameCaseInsensitive = true,
                    });
                }

                if (typeof(Controller).IsAssignableFrom(context.Controller.GetType()))
                {
                    ((Controller)context.Controller).ViewBag.Localization = localization;
                }
            }

            private static string DeduceLocale(string locale, HttpContext httpContext)
            {
                if (IsLocaleValid(locale))
                {
                    return locale;
                }

                locale = httpContext.Request.Cookies[LOCALE_COOKIE] ?? "";
                if (IsLocaleValid(locale))
                {
                    return locale;
                }

                string acceptLanguage = httpContext.Request.Headers["Accept-Language"];
                if (!string.IsNullOrWhiteSpace(acceptLanguage))
                {
                    var foundLocales = acceptLanguage.Split(',')
                        .Select(g =>
                        {
                            var groupSplit = g.Split(new string[] { ";q=" }, StringSplitOptions.RemoveEmptyEntries);
                            return new
                            {
                                Locale = groupSplit[0],
                                Quality = groupSplit.Length > 1 ? double.Parse(groupSplit[1], CultureInfo.InvariantCulture) : 1,
                            };
                        })
                        .OrderByDescending(l => l.Quality);

                    foreach (var foundLocale in foundLocales)
                    {
                        try
                        {
                            var culture = new CultureInfo(foundLocale.Locale);
                            locale = culture.TwoLetterISOLanguageName;
                            if (IsLocaleValid(locale))
                            {
                                return locale;
                            }
                        }
                        catch (Exception) { }
                    }
                }

                return DEFAULT_LOCALE;
            }

            private static bool IsLocaleValid(string locale)
            {
                return !string.IsNullOrWhiteSpace(locale) && File.Exists(string.Format(LOCALE_PATH, locale));
            }
        }
    }
}
