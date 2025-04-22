
import { FAQSection } from "@/components/chat/FAQSection";
import { FAQ } from "@/types/chat";

interface FaqTabProps {
  faqs: FAQ[];
}

export function FaqTab({ faqs }: FaqTabProps) {
  return (
    <div>
      <FAQSection faqs={faqs} />
    </div>
  );
}

