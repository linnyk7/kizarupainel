"use client";

import { useState, useEffect } from "react";
import { Bot, Zap, Touchpad, GaugeCircle, type LucideProps } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const icons: { [key: string]: React.ComponentType<LucideProps> } = {
  Bot,
  Zap,
  Touchpad,
  GaugeCircle,
};

interface FeatureToggleProps {
  name: string;
  icon: string;
}

export function FeatureToggle({ name, icon }: FeatureToggleProps) {
  const [isActive, setIsActive] = useState(false);
  const { toast } = useToast();
  const [playState, setPlayState] = useState(0);

  const Icon = icons[icon];

  useEffect(() => {
    if (playState > 0) {
      const audio = new Audio("https://cdn.pixabay.com/audio/2022/03/15/audio_1ab47c3273.mp3");
      audio.play();
    }
  }, [playState]);

  const handleToggle = (checked: boolean) => {
    setIsActive(checked);
    toast({
      title: `${name}`,
      description: `Função ${checked ? "ativada" : "desativada"}.`,
      duration: 2000,
    });
    
    setPlayState(count => count + 1);
  };

  return (
    <div className="flex items-center justify-between p-4 transition-colors hover:bg-accent/50">
      <div className="flex items-center gap-4">
        {Icon && <Icon className="h-6 w-6 text-primary" />}
        <Label htmlFor={`toggle-${name}`} className="text-lg font-medium text-foreground cursor-pointer">
          {name}
        </Label>
      </div>
      <Switch
        id={`toggle-${name}`}
        checked={isActive}
        onCheckedChange={handleToggle}
        aria-label={`Toggle ${name}`}
      />
    </div>
  );
}
