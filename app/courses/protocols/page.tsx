import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";
import ProtocolTabs from "@/components/ProtocolTabs";

export const metadata: Metadata = {
  title: "Protocols We Teach — AMBA, PCIe, USB, CXL, DDR, Ethernet",
  description:
    "Protocol training at MasterVLSI: AMBA APB/AHB/AXI/ACE, UART, SPI, I2C, GPIO, JTAG, PCIe Gen1–Gen7, USB, CXL, HDMI, DisplayPort, DDR and Ethernet.",
};

export default function Protocols() {
  return (
    <>
      <PageHero
        eyebrow="Protocol training"
        title={<>Every protocol on <span className="text-volt">modern silicon.</span></>}
        lede="From the AMBA on-chip fabric to high-speed serial links — we cover the protocols semiconductor companies actually hire for."
      >
        <Link href="/courses" className="btn btn-ghost">← Back to the full curriculum</Link>
      </PageHero>

      <section className="on-light section">
        <div className="wrap">
          <ProtocolTabs />
        </div>
      </section>

      <CtaBand
        title="Learn any protocol in depth."
        body="Protocol modules are part of the program. Sit in on a demo class and see how a protocol session runs."
      />
    </>
  );
}
