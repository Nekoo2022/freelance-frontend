import { Card, CardContent, CardHeader, CardTitle } from "@/src/shared/ui/Card";
import { GigType } from "../../types/gig.types";
import { GigRequirements } from "./parts/GigRequirements";
import { GigDescription } from "./parts/GigDescription";
import { GigHero } from "./parts/GigHero";
import { GigStats } from "./parts/GigStats";

interface GigFullContentProps {
  gig: GigType;
  formattedDate: string;
}

export function GigFullContent({ gig, formattedDate }: GigFullContentProps) {
  return (
    <div className="lg:col-span-2 space-y-6">
      {/* Изображение */}
      <GigHero gig={gig} />

      {/* Основная информация */}
      <Card className="border-2 shadow-lg">
        <CardHeader className="border-b bg-linear-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
          <CardTitle className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{gig.title}</CardTitle>
          <GigStats formattedDate={formattedDate} gig={gig} />
        </CardHeader>

        <CardContent className="pt-6 space-y-8">
          <GigDescription description={gig.description} />
          {gig.requirements && <GigRequirements requirements={gig.requirements} />}
        </CardContent>
      </Card>
    </div>
  );
}
