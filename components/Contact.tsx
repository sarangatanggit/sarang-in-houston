import { site } from "@/content/site";

export function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="contact-inner">
        <p className="big">
          What do you redo every single week?
          <br />
          Tell me about it.
        </p>
        <div className="links">
          <a className="button" href={site.bookingUrl}>
            Book a call
          </a>
          <a href={site.linkedin}>LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
