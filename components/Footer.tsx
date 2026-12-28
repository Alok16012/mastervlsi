import Logo from "./Logo";
import { site } from "@/lib/data";

// Mirrors the footer of the client's pages (site/*.html), so every page of the website matches.
const quick = [
  ["Brochure and syllabus", "/compare-institutes"],
  ["Check an internship number", "/verify"],
  ["For colleges", "/register#college"],
  ["Corporate training", "/register#corporate"],
  ["Work with us", "/register#job"],
  ["Google reviews", "https://search.google.com/local/reviews?placeid=ChIJz6gl3u0RrjsRQpv9WEEXPNo"],
];

const guides = [
  ["Best VLSI institute in Bangalore", "/best-vlsi-institute-in-bangalore"],
  ["Best VLSI institute in India", "/best-vlsi-institute-in-india"],
  ["Real-time VLSI training", "/real-time-vlsi-training"],
  ["VLSI after a career gap", "/vlsi-course-after-career-gap"],
  ["VLSI for freshers", "/vlsi-course-for-freshers"],
  ["Design verification", "/design-verification-course-in-bangalore"],
  ["PCIe, DDR and AXI protocols", "/pcie-ddr-protocol-training"],
  ["Physical design", "/physical-design-course-in-bangalore"],
  ["VLSI internship", "/vlsi-internship-in-bangalore"],
  ["Online VLSI training", "/online-vlsi-training"],
  ["For Hyderabad students", "/vlsi-training-in-hyderabad"],
  ["About our institute", "/vlsi-training-institute-in-bangalore"],
];

const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

export default function Footer() {
  return (
    <footer className="on-night">
      <div className="wrap py-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_0.9fr_1fr] text-[0.92rem]">
        <div>
          <Logo height={50} />
          <p className="muted mt-3 max-w-sm">
            1st Floor, opposite Vinayaka Temple, Udayanagar Main Road, near Tin Factory bus stop, Bangalore 560016
          </p>
          <p className="mt-2">
            <a href="https://www.google.com/maps/place/?q=place_id:ChIJz6gl3u0RrjsRQpv9WEEXPNo" target="_blank" rel="noopener noreferrer" className="text-volt hover:text-volt-deep">
              Open the map ↗
            </a>
          </p>
          <p className="muted mt-2">Open 6 AM to 8 PM, Monday to Saturday. Sunday holiday. Online access 24/7.</p>
        </div>

        <div>
          <h2 className="eyebrow">Call or WhatsApp</h2>
          <p className="mt-3 text-[1.15rem] font-bold">
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-volt">90192 32425</a>
          </p>
          <p className="mt-1 space-y-1">
            <a href="tel:+917892155615" className="block hover:text-volt">78921 55615</a>
            <a href="tel:+918431520978" className="block hover:text-volt">84315 20978</a>
          </p>
          <p className="mt-3">
            <a href={`mailto:${site.email}`} className="hover:text-volt">{site.email}</a>
          </p>
        </div>

        <div>
          <h2 className="eyebrow">Follow us</h2>
          <p className="mt-3">
            <a href="https://www.youtube.com/@mastervlsi2526?sub_confirmation=1" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-gold-flat">
              Subscribe on YouTube
            </a>
          </p>
          <ul className="mt-3 space-y-1.5">
            {Object.entries(site.social).map(([name, href]) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-volt">{name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow">Quick links</h2>
          <ul className="mt-3 space-y-1.5">
            {quick.map(([label, href]) => (
              <li key={label}>
                <a href={href} {...ext(href)} className="hover:text-volt">{label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-4">
          <h2 className="eyebrow">Guides</h2>
          <ul className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-4">
            {guides.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="hover:text-volt">{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-edge">
        <div className="wrap py-4 flex flex-col md:flex-row gap-2 justify-between text-[0.78rem] text-dim">
          <span>© {site.year} MasterVLSI. All rights reserved.</span>
          <span className="flex flex-col md:flex-row gap-2 md:gap-4">
            <a href="/privacy-policy" className="hover:text-volt">Privacy Policy</a>
            <span>All company names and trademarks belong to their respective owners.</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
