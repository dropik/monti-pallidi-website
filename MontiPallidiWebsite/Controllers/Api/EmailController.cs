using hbehr.recaptcha;
using hbehr.recaptcha.Exceptions;
using MontiPallidiWebsite.Models;
using Persits.Email;
using System;
using System.Threading.Tasks;
using System.Web.Http;

namespace MontiPallidiWebsite.Controllers.Api
{
    public class EmailController : ApiController
    {
        [HttpPost]
        public async Task<IHttpActionResult> SendEmail([FromBody] EmailDTO email)
        {
            try
            {
                var isCaptchaValid = await ReCaptcha.ValidateCaptchaAsync(email.RecaptchaToken);
                if ( !isCaptchaValid)
                {
                    return BadRequest("ReCaptcha is invalid!"); 
                }
                var mailSender = new MailSender();

                return Ok("Mail sent!");
            }
            catch (ReCaptchaException)
            {
                return BadRequest("Recaptcha is invalid!");
            }
            catch (Exception)
            {
                return BadRequest("Error occured during sending an email.");
            }
        }
    }
}