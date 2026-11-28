// Shared by ContactForm and QuoteForm. Stops a form posting to Web3Forms
// without an hCaptcha answer, which would otherwise land the visitor on a
// bare Web3Forms error page.
document.querySelectorAll<HTMLFormElement>('.js-contact-form').forEach((form) => {
  const error = form.querySelector<HTMLElement>('.captcha-error');
  form.addEventListener('submit', (event) => {
    const token = form.querySelector<HTMLTextAreaElement>('[name="h-captcha-response"]');
    if (!token || !token.value) {
      event.preventDefault();
      if (error) error.hidden = false;
      form.querySelector('.h-captcha')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    } else if (error) {
      error.hidden = true;
    }
  });
});
