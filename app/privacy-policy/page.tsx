import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How MasterVLSI collects, uses and protects the personal information you share through our website, enquiry forms, WhatsApp and Facebook / Instagram ads.",
  alternates: { canonical: "/privacy-policy" },
};

const UPDATED = "20 December 2026";

const sections: { title: string; body: ReactNode }[] = [
  {
    title: "Who we are",
    body: (
      <p>
        MasterVLSI (&ldquo;MasterVLSI&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is a VLSI design and verification
        training institute located at {site.addressLines.join(" ")}. This policy explains how we handle personal
        information when you visit {site.url.replace("https://", "")}, contact us, or respond to our advertisements
        on Facebook, Instagram or WhatsApp.
      </p>
    ),
  },
  {
    title: "Information we collect",
    body: (
      <>
        <p>We only collect information that you choose to share with us, such as:</p>
        <ul>
          <li>Your name, phone / WhatsApp number, email address and city.</li>
          <li>
            Details about your education and career, such as your engineering branch, year of graduation, current
            status (student, fresher, working professional or career gap) and when you would like to join a course.
          </li>
          <li>Any message you send us through our enquiry forms, WhatsApp, phone or email.</li>
        </ul>
        <p>
          When you submit a lead form on Facebook or Instagram, Meta (Facebook) shares the answers you provide in that form with
          us. When you message us on WhatsApp, we receive your WhatsApp number, display name and the messages you send.
        </p>
        <p>
          Like most websites, our hosting provider may automatically record basic technical data such as your browser
          type, device and pages visited, to keep the website secure and working.
        </p>
      </>
    ),
  },
  {
    title: "How we use your information",
    body: (
      <ul>
        <li>To call, message or email you about the course, batches, fees, demo classes and counselling you asked about.</li>
        <li>To enrol you in a program and provide training, mentoring and placement support.</li>
        <li>To share relevant updates about new batches, workshops and offers. You can opt out at any time.</li>
        <li>To improve our courses, website and advertising.</li>
        <li>To meet legal, tax and regulatory obligations.</li>
      </ul>
    ),
  },
  {
    title: "Sharing your information",
    body: (
      <>
        <p>
          <strong>We do not sell or rent your personal information.</strong> We share it only:
        </p>
        <ul>
          <li>
            With service providers who help us operate, such as Meta (Facebook, Instagram, WhatsApp), our website host
            and communication tools, only as needed to provide their service.
          </li>
          <li>
            With hiring partners and companies for placement purposes, only after you are enrolled and only with your
            consent.
          </li>
          <li>When required by law, or to protect the rights and safety of our students, staff or the public.</li>
        </ul>
      </>
    ),
  },
  {
    title: "How long we keep it",
    body: (
      <p>
        We keep enquiry information for as long as it is needed to respond to you and follow up about our courses,
        and normally no longer than 24 months after our last contact. Student records are kept for as long as needed
        to provide training, placement support and certificates, and to meet legal requirements.
      </p>
    ),
  },
  {
    title: "Keeping it safe",
    body: (
      <p>
        Access to your information is limited to MasterVLSI staff and counsellors who need it to help you. We use
        reasonable technical and organisational measures to protect it, although no method of transmission or storage
        over the internet is completely secure.
      </p>
    ),
  },
  {
    title: "Your choices and rights",
    body: (
      <>
        <p>
          In line with India&rsquo;s Digital Personal Data Protection Act, 2023, you can ask us at any time to:
        </p>
        <ul>
          <li>Tell you what personal information we hold about you.</li>
          <li>Correct or update your information.</li>
          <li>Delete your information, or withdraw your consent to being contacted.</li>
        </ul>
        <p>
          Simply reply &ldquo;STOP&rdquo; on WhatsApp or write to us using the details below, and we will act on your
          request within a reasonable time.
        </p>
      </>
    ),
  },
  {
    title: "Children",
    body: (
      <p>
        Our programs are meant for engineering students and graduates. We do not knowingly collect information from
        children under 18 without the consent of a parent or guardian.
      </p>
    ),
  },
  {
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time. The latest version will always be available on this page, with
        the date it was last updated.
      </p>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        lede={`How MasterVLSI collects, uses and protects your personal information. Last updated ${UPDATED}.`}
      />

      <section className="on-light section">
        <div className="wrap">
          <div className="max-w-3xl space-y-8 text-[0.98rem] leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ul]:mt-2 [&_p+p]:mt-3 [&_ul+p]:mt-3">
            {sections.map((s, i) => (
              <div key={s.title}>
                <h2 className="t-2">
                  <span className="mono text-volt-deep mr-2">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                <div className="text-slate mt-3">{s.body}</div>
              </div>
            ))}

            <div>
              <h2 className="t-2">
                <span className="mono text-volt-deep mr-2">{String(sections.length + 1).padStart(2, "0")}</span>
                Contact us
              </h2>
              <div className="text-slate mt-3">
                <p>For any question or request about your personal information, contact:</p>
                <address className="not-italic mt-3">
                  MasterVLSI
                  {site.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                  <span className="block mt-2">
                    Email:{" "}
                    <a href={`mailto:${site.email}`} className="underline hover:text-volt-deep">
                      {site.email}
                    </a>
                  </span>
                  <span className="block">
                    Phone / WhatsApp:{" "}
                    <a href={site.phoneHref} className="underline hover:text-volt-deep">
                      {site.phone}
                    </a>
                  </span>
                  <span className="block">Hours: {site.hours}</span>
                </address>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
