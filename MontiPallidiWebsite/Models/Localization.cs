namespace MontiPallidiWebsite.Models
{
    public class Localization
    {
        public string Locale { get; set; } = "";
        public MainSection MainSection { get; set; } = new MainSection();
    }

    public class MainSection
    {
        public string Title { get; set; } = "";
    }
}