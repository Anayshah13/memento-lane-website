import { BRAND, buildWhatsAppUrl } from "../../lib/brand";
import { EnquiryForm } from "./EnquiryForm";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { Blob } from "./Blob";

const [primary, second] = BRAND.phones;

const WAYS = [
  { label: "WhatsApp", value: primary.display, href: buildWhatsAppUrl("Hi Memento Lane! I'd like to order something custom."), Icon: WhatsAppIcon, external: true },
  { label: "Call", value: second.display, href: `tel:${second.tel}`, Icon: PhoneIcon, external: false },
  { label: "Instagram", value: BRAND.instagramHandle, href: BRAND.instagramUrl, Icon: InstagramIcon, external: true },
];

export function ContactSection() {
  return (
    <section id="contact" className="relative -mt-0.5 overflow-hidden bg-[linear-gradient(var(--color-linen)_4px,var(--color-powder-soft)_4px)] pb-20 pt-28 md:pt-40">
      {/* The section above flows into this one along a soft wave */}
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 z-10 h-[clamp(40px,7vw,104px)] w-full"
        aria-hidden="true"
      >
        <path d="M0 0H1440V40C1260 96 1060 100 820 62S330 8 0 70Z" fill="#FFFAF8" />
      </svg>
      <div className="relative mx-auto grid max-w-[1060px] items-center gap-10 px-5 sm:px-8 md:grid-cols-2 md:gap-16">
        <div className="relative z-10">
          <h2 className="section-title">Contact Us</h2>
          <ul data-m="list" className="mt-7 space-y-2">
            {WAYS.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex w-fit items-center gap-4 rounded-full py-1.5 pr-4"
                >
                  <span className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-linen">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="block text-[14px] text-graphite-soft">{label}</span>
                    <span className="block font-display text-[1.35rem] font-semibold leading-tight underline-offset-4 group-hover:underline">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          {/* Offsets keep both blobs whole: clear of the wave above and the screen edges */}
          <Blob pop shape={3} color="#B5DBD0" className="absolute -right-4 -top-16 w-72 sm:-right-7 md:w-80 xl:-right-26" />
          <Blob pop shape={9} color="#F3C9B7" className="absolute -bottom-24 -left-4 w-72 md:-left-28" />
          <div data-m="rise" className="relative rounded-[32px] bg-linen p-6 shadow-[0_24px_50px_-28px_rgba(120,60,70,0.5)] sm:p-8">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
