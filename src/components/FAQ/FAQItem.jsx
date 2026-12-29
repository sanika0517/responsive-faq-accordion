
import { useId } from "react";

function FAQItem({ item, index, isOpen, onToggle }) {
  const id = useId();

  const questionId = `${id}-question`;
  const answerId = `${id}-answer`;

  return (
    <article className={`faq-item ${isOpen ? "is-open" : ""}`}>
      <h3 className="faq-question">
        <button
          type="button"
          id={questionId}
          className="faq-trigger"
          aria-expanded={isOpen}
          aria-controls={answerId}
          onClick={onToggle}
        >
          <span className="faq-number" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="faq-question-text">
            {item.question}
          </span>

          <span className="faq-icon" aria-hidden="true">
            <span className="icon-horizontal"></span>
            <span className="icon-vertical"></span>
          </span>
        </button>
      </h3>

      <div
        id={answerId}
        className="faq-answer"
        role="region"
        aria-labelledby={questionId}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="faq-answer-inner">
          <p>{item.answer}</p>
        </div>
      </div>
    </article>
  );
}

export default FAQItem;
