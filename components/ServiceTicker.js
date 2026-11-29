import { Sparkles } from "./Icons";

const services = ["Design", "IT", "Web", "App", "Strategy", "Brand"];

export default function ServiceTicker() {
  return (
    <div
      role="group"
      aria-label="Layanan: Design, IT, Web, App, Strategy, Brand"
      className="overflow-hidden border-y border-brown/10 bg-butter py-3.5 sm:py-4"
    >
      <div className="ticker-track animate-ticker flex items-center">
        {[0, 1, 2, 3].map((repeat) => (
          <div key={repeat} className="flex shrink-0 items-center" aria-hidden={repeat > 0}>
            {services.map((service) => (
              <span key={`${repeat}-${service}`} className="flex items-center gap-5 px-4 text-base font-medium tracking-[-0.04em] sm:gap-6 sm:px-6 sm:text-lg">
                {service}
                <Sparkles className="h-4 w-4 text-terracotta" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
