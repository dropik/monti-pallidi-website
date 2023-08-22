using MailKit.Net.Smtp;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using MimeKit;
using MontiPallidiWebsite.Models;
using MontiPallidiWebsiteCore.Models;

namespace MontiPallidiWebsiteCore.Controllers.Api
{
    [ApiController]
    [Route("api/email")]
    public class EmailController : Controller
    {
        private readonly Secrets _secrets;

        public EmailController(IOptions<Secrets> secrets)
        {
            _secrets = secrets.Value;
        }

        [HttpPost]
        public async Task<IActionResult> SendEmail([FromBody] EmailDTO email)
        {
            try
            {
                using var httpClient = new HttpClient();
                var verifyResult = await httpClient.PostAsync(
                    "https://www.google.com/recaptcha/api/siteverify",
                    new FormUrlEncodedContent(new Dictionary<string, string>()
                    {
                        { "secret", _secrets.RecaptchaSecretKey },
                        { "response", email.RecaptchaToken },
                    }));
                if (!verifyResult.IsSuccessStatusCode)
                {
					return BadRequest("ReCaptcha is invalid!");
				}
                var verifyResponse = await verifyResult.Content.ReadFromJsonAsync<RecaptchVerifyResponse>();
                if (!(verifyResponse?.success ?? false))
                {
					return BadRequest("ReCaptcha is invalid!");
				}

                using var client = new SmtpClient();
                var server = _secrets.SmtpServer;
                var port = _secrets.SmtpPort;
                var username = _secrets.SmtpUsername;
                var password = _secrets.SmtpPassword;
                var senderName = _secrets.RequestSenderName;
                var destinationName = _secrets.RequestDestinationName;
                var destinationAddress = _secrets.RequestDestinationAddress;

                await client.ConnectAsync(server, port, MailKit.Security.SecureSocketOptions.SslOnConnect);
                await client.AuthenticateAsync(username, password);
                var message = new MimeMessage();
                message.From.Add(new MailboxAddress(senderName, username));
                message.To.Add(new MailboxAddress(destinationName, destinationAddress));
                message.Subject = $"Nuova richiesta da {email.Name}";
                message.Body = new TextPart("html")
                {
                    Text = $@"
<h1 style=""font-family: sans-serif; font-weight: normal; font-size: 36px; line-height: 44px; margin-bottom: 0;"">Hai ricevuto una nuova richiesta da <b>{email.Name}</b>!</h1>
<h2 style=""font-family: sans-serif; font-weight: normal; font-size: 22px; line-height: 28px; margin-top: 0;"">Puoi contattarlo/a all'indirizzo email <a href=""mailto:{email.Email}"">{email.Email}</a>.</h2>

<h3 style=""font-family: sans-serif; font-weight: bold; font-size: 16px; line-height: 24px; letter-spacing: 0.15px; margin-top: 48px; margin-bottom: 0;"">Il messaggio della richiesta:</h3>
<p style=""font-family: sans-serif; font-weight: normal; font-size: 16px; line-height: 24px; letter-spacing: 0.5px; white-space: pre-line; margin-top: 0;"">{email.Body}</p>
",
                };
                await client.SendAsync(message);

                return Ok("Mail sent!");
            }
            catch (Exception)
            {
                return BadRequest("Error occured during sending an email.");
            }
        }

        private class RecaptchVerifyResponse
        {
            public bool success { get; set; }
        }
    }
}