"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface FeatureToggleProps {
  name: string;
}

export function FeatureToggle({ name }: FeatureToggleProps) {
  const [isActive, setIsActive] = useState(false);
  const { toast } = useToast();

  const handleToggle = (checked: boolean) => {
    setIsActive(checked);
    toast({
      title: `${name}`,
      description: `Função ${checked ? "ativada" : "desativada"}.`,
      duration: 2000,
    });
  };

  return (
    <div className="flex items-center justify-between p-4">
      <Label htmlFor={`toggle-${name}`} className="text-lg font-medium text-foreground cursor-pointer">
        {name}
      </Label>
      <Switch
        id={`toggle-${name}`}
        checked={isActive}
        onCheckedChange={handleToggle}
        aria-label={`Toggle ${name}`}
      />
    </div>
  );
}
