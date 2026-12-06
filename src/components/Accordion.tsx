import React, { useState } from "react";
import "./accordion.css";

export interface AccordionItemData {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItemData[];
  allowMultiple?: boolean;
  defaultOpenIds?: string[];
}

export const Accordion: React.FC<AccordionProps> = ({
  items = [],
  allowMultiple = false,
  defaultOpenIds = [],
}) => {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div className="fp-accordion">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const contentId = `fp-accordion-panel-${item.id}`;
        const triggerId = `fp-accordion-trigger-${item.id}`;

        return (
          <div
            key={item.id}
            className={`fp-accordion__item ${
              isOpen ? "fp-accordion__item--open" : ""
            }`}
          >
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={contentId}
              onClick={() => toggleItem(item.id)}
              className="fp-accordion__trigger"
            >
              <span className="fp-accordion__title">{item.title}</span>
              <span className="fp-accordion__icon" aria-hidden="true" />
            </button>

            {/* Grid wrapper creates the smooth slideToggle height transition */}
            <div
              id={contentId}
              role="region"
              aria-labelledby={triggerId}
              className="fp-accordion__panel"
            >
              <div className="fp-accordion__panel-inner">
                <div className="fp-accordion__content">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
