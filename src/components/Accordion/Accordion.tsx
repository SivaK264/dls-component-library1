import { useId, useState } from 'react';
import type { ReactNode } from 'react';

export type AccordionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
};

export type AccordionProps = {
  items: AccordionItem[];
  shouldAllowMultipleExpanded?: boolean;
};

export function Accordion({
  items,
  shouldAllowMultipleExpanded = true
}: AccordionProps) {
  const accordionId = useId();
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const handleToggle = (itemId: string) => {
    setExpandedIds((currentExpandedIds) => {
      const isExpanded = currentExpandedIds.includes(itemId);

      if (isExpanded) {
        return currentExpandedIds.filter((id) => id !== itemId);
      }

      if (!shouldAllowMultipleExpanded) {
        return [itemId];
      }

      return [...currentExpandedIds, itemId];
    });
  };

  return (
    <div>
      {items.map((item) => {
        const isExpanded = expandedIds.includes(item.id);
        const buttonId = `${accordionId}-${item.id}-button`;
        const regionId = `${accordionId}-${item.id}-region`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isExpanded}
                aria-controls={regionId}
                onClick={() => handleToggle(item.id)}
              >
                {item.title}
              </button>
            </h3>

            <div
              id={regionId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isExpanded}
            >
              {isExpanded ? item.content : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
