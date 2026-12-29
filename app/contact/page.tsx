
import Link from "next/link";
import "./page.css";
import {
  Heart,
  Mail,
  MessageSquare,
  Send,
  User,
} from "lucide-react";

export default function ContactPage() {
  return (
    <main className="contact-page">

    
      

      {/* Contact Section */}
      <section className="contact-container">

        {/* Left Content */}
        <div className="contact-info">

          <h1>
            Get in Touch
            <span>We're Here to Help</span>
          </h1>

          <p className="contact-description">
            Have questions about the app or milk donation?
            Our support team is ready to assist you.
          </p>

          <div className="contact-detail">
            <div className="contact-icon email-icon">
              <Mail size={19} />
            </div>

            <div>
              <small>Email Us</small>
              <p>support@momsmilk.app</p>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-icon message-icon">
              <MessageSquare size={19} />
            </div>

            <div>
              <small>Response Time</small>
              <p>Within 24 hours</p>
            </div>
          </div>

          {/* FAQ */}
          <div className="faq-section">
            <h2>Frequently Asked</h2>

            <div className="faq-card">
              <strong>Is the app free to use?</strong>
              <p>
                Yes! Basic tracking features are completely
                free. Premium analytics available.
              </p>
            </div>

            <div className="faq-card">
              <strong>Is milk donation safe?</strong>
              <p>
                We verify all donor profiles and provide
                safety guidelines for every connection.
              </p>
            </div>
          </div>

        </div>

        {/* Right Contact Form */}
        <div className="contact-form-card">

          <h2>Send us a message</h2>

          <form action="#" method="GET">

            <label htmlFor="name">Name</label>

            <div className="input-wrapper">
              <User size={16} />
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                required
              />
            </div>

            <label htmlFor="email">Email</label>

            <div className="input-wrapper">
              <Mail size={16} />
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your.email@example.com"
                required
              />
            </div>

            <label htmlFor="message">Message</label>

            <textarea
              id="message"
              name="message"
              placeholder="How can we help you?"
              rows={3}
              required
            />

            <button type="submit" className="send-button">
              <Send size={14} />
              Send Message
            </button>

          </form>

        </div>

      </section>

      {/* Footer */}
      <footer className="contact-footer">
        <Heart size={17} />
        <span>Mom's Milk © 2026. All rights reserved.</span>
      </footer>

    </main>
  );
}
