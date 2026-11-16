import { CreditCard, ShieldCheck, Truck, Medal } from "@phosphor-icons/react/dist/ssr";

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Quality Assured",
    description: "Pro-grade standards on every product.",
  },
  {
    icon: Truck,
    title: "Worldwide Delivery",
    description: "Shipping from S$4.99.",
  },
  {
    icon: CreditCard,
    title: "Online payment",
    description: "Pay by card at checkout.",
  },
  {
    icon: Medal,
    title: "Athlete Tested",
    description: "Developed with pro players.",
  },
];

export function TrustBar() {
  return (
    <section className="py-6 sm:py-8 bg-white border-y border-border">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {trustItems.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-900">
                <item.icon size={20} weight="regular" />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-zinc-900">{item.title}</h3>
                <p className="text-xs text-zinc-500 mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
