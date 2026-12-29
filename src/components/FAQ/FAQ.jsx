
import { useId, useState } from "react";
import FAQItem from "./FAQItem";
import "./FAQ.css";

function FAQ({
  items = [],
  title = "Frequently asked questions.",
  description = "Everything you need to know about our services, development process and technology solutions.",
  defaultOpenId = null,
  allowMultiple = false,
  contactHref,
}) {
  const headingId = useId();

  const [openIds, setOpenIds] = useState(
    defaultOpenId !== null ? [defaultOpenId] : []
  );

  const handleToggle = (id) => {
    setOpenIds((previousIds) => {
      if (previousIds.includes(id)) {
        return previousIds.filter((openId) => openId !== id);
      }

      return allowMultiple
        ? [...previousIds, id]
        : [id];
    });
  };

  return (
    <section
      className="faq-section"
      aria-labelledby={headingId}
    >
      <div className="faq-container">

        {/* Left Section */}
        <div className="faq-intro">
          <span className="faq-label">
            Your questions, answered
          </span>

          <h2 id={headingId} className="faq-title">
            {title}
          </h2>

          <p className="faq-description">
            {description}
          </p>

          <div className="faq-contact-card">
            <div className="faq-contact-icon" aria-hidden="true">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z" />
              </svg>
            </div>

            <h3>Still have questions?</h3>

            <p>
              Find the right technology solution for your
              business. Our team is here to help.
            </p>

            {contactHref && (
              <a href={contactHref} className="faq-contact-link">
                Talk to our experts
                <span aria-hidden="true"> →</span>
              </a>
            )}
          </div>
        </div>

        {/* Right Section */}
        <div className="faq-list">
          {items.map((item, index) => (
            <FAQItem
              key={item.id}
              item={item}
              index={index}
              isOpen={openIds.includes(item.id)}
              onToggle={() => handleToggle(item.id)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;
