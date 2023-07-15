namespace MontiPallidiWebsite.Models
{
    public class Localization
    {
        public string Locale { get; set; } = "";
        public Head Head { get; set; } = new Head();
        public MainSection MainSection { get; set; } = new MainSection();
    }

    public class Head
    {
        public string Title { get; set; }
        public string Description { get; set; }
    }

    public class MainSection
    {
        public string Title { get; set; } = "";
    }
}