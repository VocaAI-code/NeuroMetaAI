import { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { 
  Sparkles, 
  Brain, 
  Zap, 
  Bot, 
  Cpu, 
  Atom,
  Stars,
  Wand2,
  type LucideIcon 
} from "lucide-react";

export const iconOptions: { icon: LucideIcon; name: string }[] = [
  { icon: Sparkles, name: "Sparkles" },
  { icon: Brain, name: "Brain" },
  { icon: Zap, name: "Zap" },
  { icon: Bot, name: "Bot" },
  { icon: Cpu, name: "Cpu" },
  { icon: Atom, name: "Atom" },
  { icon: Stars, name: "Stars" },
  { icon: Wand2, name: "Wand" },
];

interface IconPickerProps {
  selectedIcon: string;
  onIconChange: (iconName: string) => void;
  size?: "sm" | "lg";
}

export function IconPicker({ selectedIcon, onIconChange, size = "sm" }: IconPickerProps) {
  const [open, setOpen] = useState(false);
  const CurrentIcon = iconOptions.find(i => i.name === selectedIcon)?.icon || Sparkles;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button className="p-1 rounded-md hover:bg-muted transition-colors group">
          <CurrentIcon 
            className={`${size === "lg" ? "h-16 w-16" : "h-7 w-7"} text-primary transition-transform group-hover:scale-110`} 
          />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-48 p-2">
        <p className="text-xs text-muted-foreground mb-2 px-1">Choose icon</p>
        <div className="grid grid-cols-4 gap-1">
          {iconOptions.map(({ icon: Icon, name }) => (
            <Button
              key={name}
              variant={selectedIcon === name ? "secondary" : "ghost"}
              size="sm"
              className="h-10 w-10 p-0"
              onClick={() => {
                onIconChange(name);
                setOpen(false);
              }}
            >
              <Icon className="h-5 w-5" />
            </Button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}