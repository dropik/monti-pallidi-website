using System.Web.Optimization;

namespace MontiPallidiWebsite
{
    public class BundleConfig
    {
        public static void RegisterBundles(BundleCollection bundles)
        {
            bundles.Add(new StyleBundle("~/bundle/styles").Include(
                "~/styles/style.css",
                "~/styles/fontawesome/css/all.min.css"));

            bundles.Add(new ScriptBundle("~/bundle/scripts").Include(
                "~/scripts/script.js"));
        }
    }
}
