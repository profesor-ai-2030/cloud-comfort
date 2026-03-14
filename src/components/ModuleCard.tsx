import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Topic {
  title: string;
  description: string;
}

interface ModuleCardProps {
  number: number;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  topics: Topic[];
}

const ModuleCard = ({ number, title, description, icon: Icon, color, topics }: ModuleCardProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-card rounded-2xl border border-border card-hover overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-6 md:p-8 focus:outline-none"
      >
        <div className="flex items-start gap-5">
          <div
            className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: color + "18", color }}
          >
            <Icon size={28} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <span
                className="text-xs font-bold px-3 py-1 rounded-full"
                style={{ backgroundColor: color + "18", color }}
              >
                Módulo {number}
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-card-foreground mb-2">{title}</h3>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">{description}</p>
          </div>
          <div className="flex-shrink-0 text-muted-foreground mt-2">
            {isOpen ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </div>
        </div>
      </button>

      {isOpen && (
        <div className="px-6 md:px-8 pb-6 md:pb-8 border-t border-border">
          <div className="grid gap-4 mt-6">
            {topics.map((topic, idx) => (
              <div
                key={idx}
                className="flex gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
              >
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                  style={{ backgroundColor: color + "18", color }}
                >
                  {idx + 1}
                </div>
                <div>
                  <h4 className="font-semibold text-card-foreground text-sm md:text-base">{topic.title}</h4>
                  <p className="text-muted-foreground text-xs md:text-sm mt-1">{topic.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ModuleCard;
