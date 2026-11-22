import { Sparkles } from "./Icons";

const services = ["Design", "IT", "Web", "App", "Strategy", "Brand"];

export default function ServiceTicker() {
  return (
    <div className="overflow-hidden border-y border-brown/10 bg-butter py-5" aria-label="Layanan: Design, IT, Web, App, Strategy, Brand">
      <div className="ticker-track animate-ticker flex items-center">
        {[0, 1, 2, 3].map((repeat) => (
          <div key={repeat} className="flex shrink-0 items-center">
            {services.map((service) => (
              <span key={`${repeat}-${service}`} className="flex items-center gap-8 px-6 text-xl font-medium tracking-[-0.04em] sm:gap-10 sm:px-8 sm:text-2xl">
                {service}
                <Sparkles className="h-5 w-5 text-terracotta" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
