import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FeatureToggle } from "@/components/feature-toggle";
import { Separator } from "@/components/ui/separator";

const features = [
  { name: "Headtrick", icon: "Bot" },
  { name: "Remover Tremedeira", icon: "Zap" },
  { name: "Reparar Touch", icon: "Touchpad" },
  { name: "Tirar Delay", icon: "GaugeCircle" },
];

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-gradient-to-br from-background to-slate-900 p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-md">
        <Card className="border-primary/20 bg-card/80 backdrop-blur-sm shadow-2xl shadow-primary/10">
          <CardHeader>
            <CardTitle className="text-center text-3xl font-bold tracking-tight text-foreground">
              Painel de Funções
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="flex flex-col">
              {features.map((feature, index) => (
                <div key={feature.name}>
                  <FeatureToggle name={feature.name} icon={feature.icon} />
                  {index < features.length - 1 && <Separator className="bg-border/50" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
