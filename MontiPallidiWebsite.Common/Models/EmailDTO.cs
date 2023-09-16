namespace MontiPallidiWebsite.Common.Models
{
    public class EmailDTO
    {
        public string Email { get; set; } = "";
        public string Name { get; set; } = "";
        public string Body { get; set; } = "";
        public string RecaptchaToken { get; set; } = "";
    }
}