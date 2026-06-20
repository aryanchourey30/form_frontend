import { useState } from "react";

const CONTACT_API = "https://www.greatfrontend.com/api/questions/contact-form";

export default function App() {
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
    };

    try {
      const response = await fetch(CONTACT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      form.reset();
      setStatus("success");
      setFeedback("Thanks for reaching out. Your message has been sent!");
    } catch (error) {
      console.error(error);
      setStatus("error");
      setFeedback("We couldn't send your message. Please try again.");
    }
  }

  return (
    <main className="page-shell">
      <section className="contact-card" aria-labelledby="contact-heading">
        <div className="intro">
          <p className="eyebrow">Get in touch</p>
          <h1 id="contact-heading">Contact us</h1>
          <p className="description">
            Have a question or some feedback? Send us a note and we’ll get back to you.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" placeholder="Your name" />
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="you@example.com" />
          </div>

          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="6"
              placeholder="How can we help?"
            />
          </div>

          <button type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending…" : "Send"}
          </button>

          <p
            className={`feedback ${status}`}
            role="status"
            aria-live="polite"
          >
            {feedback}
          </p>
        </form>
      </section>
    </main>
  );
}
