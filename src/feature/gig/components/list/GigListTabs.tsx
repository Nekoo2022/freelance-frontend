import { useGigStatus } from "../../hooks/useGigStatus";
import { GigType } from "../../types/gig.types";
import { GigCard } from "./GigCard";
import { TabsTrigger, Tabs, TabsContent, TabsList } from "@/src/shared/ui/Tabs";
import { cn } from "@/src/shared/lib/utils";
import { GIG_TABS } from "../../constants/GigTabs";

interface GigListTabsProps {
  gigs: GigType[];
}

export function GigListTabs({ gigs }: GigListTabsProps) {
  const { activeStatus, setActiveStatus } = useGigStatus();

  const getGigsByStatus = (status: "DRAFT" | "PUBLISHED" | "ARCHIVED") => {
    return gigs.filter((gig) => gig.status === status);
  };

  const filteredGigs = getGigsByStatus(activeStatus);

  return (
    <div className="space-y-6">
      <Tabs value={activeStatus} onValueChange={(val) => setActiveStatus(val as typeof activeStatus)}>
        <TabsList className="w-full bg-gray-100 dark:bg-gray-800 p-2 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm h-auto">
          {GIG_TABS.map((tab) => {
            const count = getGigsByStatus(tab.value).length;
            const isActive = activeStatus === tab.value;

            return (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className={cn(
                  "relative flex-1 flex items-center justify-center gap-2 px-5 py-2 rounded-lg font-medium transition-all duration-300",
                  "hover:bg-white/50 dark:hover:bg-gray-700/50",
                  isActive
                    ? "bg-white dark:bg-gray-700 shadow-md text-gray-900 dark:text-white"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                )}
              >
                <span className={cn("transition-transform duration-300", isActive && "scale-110")}>
                  {tab.icon}
                </span>
                <span className="hidden sm:inline">{tab.label}</span>
                <span
                  className={cn(
                    "ml-1 px-2 py-0.5 rounded-full text-xs font-semibold transition-all duration-300",
                    isActive
                      ? "bg-linear-to-br " + tab.color + " text-white shadow-sm"
                      : "bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-400"
                  )}
                >
                  {count}
                </span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        <TabsContent value={activeStatus} className="mt-6">
          {filteredGigs.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 transition-opacity duration-300">
              {filteredGigs.map((gig) => (
                <GigCard key={gig.id} {...gig} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 px-4">
              <div
                className={cn(
                  "w-24 h-24 rounded-full flex items-center justify-center mb-6",
                  GIG_TABS.find((t) => t.value === activeStatus)?.bgColor
                )}
              >
                {GIG_TABS.find((t) => t.value === activeStatus)?.icon && (
                  <div
                    className={cn(
                      "w-12 h-12 rounded-full bg-linear-to-br flex items-center justify-center",
                      GIG_TABS.find((t) => t.value === activeStatus)?.color
                    )}
                  >
                    <div className="text-white">{GIG_TABS.find((t) => t.value === activeStatus)?.icon}</div>
                  </div>
                )}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {activeStatus === "PUBLISHED" && "Нет опубликованных кворков"}
                {activeStatus === "DRAFT" && "Нет черновиков"}
                {activeStatus === "ARCHIVED" && "Архив пуст"}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-center max-w-md">
                {activeStatus === "PUBLISHED" &&
                  "Создайте и опубликуйте свой первый кворк, чтобы начать получать заказы"}
                {activeStatus === "DRAFT" && "Создайте новый кворк, чтобы начать работу над ним"}
                {activeStatus === "ARCHIVED" && "Здесь будут отображаться ваши архивированные кворки"}
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
