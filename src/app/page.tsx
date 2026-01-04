import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FeatureToggle } from "@/components/feature-toggle";
import { Separator } from "@/components/ui/separator";

const features = [
  "Headtrick",
  "Remover Tremedeira",
  "Reparar Touch",
  "Tirar Delay",
];

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-md">
        <Card className="border-border/50 shadow-lg shadow-primary/5">
          <CardHeader>
            <CardTitle className="text-center text-3xl font-bold tracking-tight text-foreground">
              Painel de Funções
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="flex flex-col">
              {features.map((feature, index) => (
                <div key={feature}>
                  <FeatureToggle name={feature} />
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
