import { MapPin, Clock, ShieldCheck, Phone } from "lucide-react";
import { clinicInfo } from "@/lib/data";

export function TrustBar() {
  const highlights = [
    {
      icon: MapPin,
      title: `${clinicInfo.branch}, ${clinicInfo.city}`,
      subtitle: "Crystal Heaven Complex, Mavdi Road",
    },
    {
      icon: Clock,
      title: "Mon – Sat Open",
      subtitle: "9:00 AM – 8:30 PM (Sun Closed)",
    },
    {
      icon: ShieldCheck,
      title: "Hospital-Grade Hygiene",
      subtitle: "Multi-Tier Autoclave Sterilization",
    },
    {
      icon: Phone,
      title: clinicInfo.phone,
      subtitle: "Direct Reception & Emergency Desk",
      href: `tel:${clinicInfo.phone.replace(/[^0-9+]/g, "")}`,
    },
  ];

  return (
    <div className="bg-white border-y border-border py-7 sm:py-9 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-border">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            const content = (
              <div className="flex items-center gap-4">
                <div className="bg-surface p-3 rounded-2xl text-primary shrink-0 border border-border shadow-2xs">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-sm sm:text-base text-text-primary font-heading tracking-tight truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-text-secondary font-medium truncate">
                    {item.subtitle}
                  </div>
                </div>
              </div>
            );

            return (
              <div
                key={item.title}
                className={`${index !== 0 ? "pt-4 sm:pt-0 lg:pl-8" : ""}`}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    className="block group hover:opacity-90 transition-opacity"
                  >
                    {content}
                  </a>
                ) : (
                  content
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
