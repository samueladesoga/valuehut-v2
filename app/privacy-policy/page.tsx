import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage/LegalPage";

// DRAFT: to be reviewed by a solicitor before publishing. Kept out of search
// results (noindex) and out of the sitemap until it has been approved.
// TODO before approval: fill in the company number and registered office, and
// confirm the Google Analytics retention period matches the account setting.
export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How ValueHut Consulting Limited collects, uses and protects your personal data.",
  alternates: {
    canonical: "https://www.valuehut.co/privacy-policy",
  },
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="2 December 2026">
      <p>
        This policy explains how ValueHut Consulting Limited (&ldquo;ValueHut&rdquo;,
        &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects and uses personal data when you
        visit www.valuehut.co, contact us, or book one of our classes. It also
        explains your rights and how to use them.
      </p>

      <h2>1. Who we are</h2>
      <p>
        ValueHut Consulting Limited is a company registered in England and Wales
        (company number [COMPANY NUMBER]), with its registered office at
        [REGISTERED OFFICE ADDRESS]. Our VAT registration number is 206285618.
        We have offices in Harlow, United Kingdom (North Westgate House, Harlow,
        CM20 1YS) and Lagos, Nigeria (22 Glover Road, Ikoyi, Lagos).
      </p>
      <p>
        We are the controller of the personal data described in this policy. You
        can contact us about anything in it at{" "}
        <a href="mailto:info@valuehut.co">info@valuehut.co</a>.
      </p>

      <h2>2. The personal data we collect</h2>
      <h3>When you contact us</h3>
      <p>
        If you use our contact form or email us, we collect your name, email
        address, company, phone number, the service you are interested in, and
        anything you tell us in your message.
      </p>
      <h3>When you book a class</h3>
      <p>
        We collect the name and email address of the person booking, the
        company or organisation, the number of attendees, and any discount code
        used. If you pay by invoice we also collect the billing contact,
        billing address, phone number, invoice email address and any purchase
        order number. We may also collect attendee names and email addresses so
        we can send joining details and register attendees for their
        assessments.
      </p>
      <h3>When you pay by card</h3>
      <p>
        Card payments are handled by Stripe. Your card details go directly to
        Stripe and are not seen or stored by us. We receive confirmation of the
        payment and limited details such as the card type and last four digits.
      </p>
      <h3>When you browse our website</h3>
      <p>
        We use Google Analytics and Google Tag Manager to understand how people
        use our website. These collect information such as the pages you visit,
        how you arrived at the site, your approximate location, and your device
        and browser type. See section 7 for more about cookies.
      </p>

      <h2>3. How we use your data and our lawful basis</h2>
      <ul>
        <li>
          <strong>To provide the classes and services you book</strong>, including
          confirming your place, sending joining instructions, issuing invoices
          and arranging assessments. Lawful basis: performance of a contract.
        </li>
        <li>
          <strong>To reply to your enquiries</strong> and discuss how we can help
          you. Lawful basis: our legitimate interest in responding to people who
          contact us, or taking steps at your request before entering into a
          contract.
        </li>
        <li>
          <strong>To keep financial and tax records.</strong> Lawful basis: legal
          obligation.
        </li>
        <li>
          <strong>To understand and improve our website.</strong> Lawful basis:
          consent, where the law requires it for analytics cookies, and
          otherwise our legitimate interest in running a useful website.
        </li>
        <li>
          <strong>To tell you about future classes and events</strong>, where you
          have agreed to hear from us or are an existing client. You can opt out
          at any time. Lawful basis: consent or legitimate interest.
        </li>
      </ul>
      <p>We do not sell your personal data, and we do not use it for automated decision-making.</p>

      <h2>4. Who we share your data with</h2>
      <p>We share personal data only where we need to, with:</p>
      <ul>
        <li>Stripe, to process card payments;</li>
        <li>Amazon Web Services, to send emails such as invoices and booking confirmations;</li>
        <li>EmailJS, which delivers messages sent through our contact form;</li>
        <li>Google, for website analytics and the maps on our contact page;</li>
        <li>Calendly, if you book a call with us;</li>
        <li>Scrum.org, to register attendees for Scrum.org classes and assessments;</li>
        <li>Wise, our bank for some invoice payments;</li>
        <li>our professional advisers, such as accountants and lawyers; and</li>
        <li>authorities such as HMRC, where the law requires it.</li>
      </ul>

      <h2>5. International transfers</h2>
      <p>
        We work from the United Kingdom and Nigeria, and some of our providers
        are based in the United States. Where personal data leaves the United
        Kingdom, we make sure it is protected, for example by using providers in
        countries the UK recognises as adequate, or by using the UK&rsquo;s
        approved data transfer agreements.
      </p>

      <h2>6. How long we keep your data</h2>
      <ul>
        <li>Enquiries that do not lead to a booking: up to 2 years after our last contact.</li>
        <li>Booking, invoice and payment records: 6 years after the end of the financial year they relate to, as required for tax purposes.</li>
        <li>Website analytics data: no longer than 14 months.</li>
      </ul>

      <h2>7. Cookies</h2>
      <p>
        Cookies are small files stored on your device. We use them for the
        following purposes:
      </p>
      <ul>
        <li>
          <strong>Analytics:</strong> Google Analytics cookies (named
          <code> _ga</code> and <code>_ga_*</code>) help us see how visitors use
          the site.
        </li>
        <li>
          <strong>Payments:</strong> Stripe sets cookies on our checkout page to
          process payments securely and prevent fraud.
        </li>
        <li>
          <strong>Third-party content:</strong> the Google Maps on our contact
          page and the Trustpilot widget may set their own cookies.
        </li>
      </ul>
      <p>
        You can block or delete cookies in your browser settings, and you can
        stop Google Analytics collecting data with Google&rsquo;s{" "}
        <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
          opt-out browser add-on
        </a>
        . Blocking cookies may stop some parts of the site, such as checkout,
        working properly.
      </p>

      <h2>8. Your rights</h2>
      <p>Under data protection law you have the right to:</p>
      <ul>
        <li>ask for a copy of the personal data we hold about you;</li>
        <li>ask us to correct data that is wrong or incomplete;</li>
        <li>ask us to delete your data;</li>
        <li>ask us to restrict how we use your data;</li>
        <li>object to us using your data, including for marketing;</li>
        <li>ask for your data in a portable format; and</li>
        <li>withdraw your consent at any time, where we rely on consent.</li>
      </ul>
      <p>
        To use any of these rights, email{" "}
        <a href="mailto:info@valuehut.co">info@valuehut.co</a>. We will reply
        within one month. Some rights have exceptions, for example we must keep
        financial records for tax purposes.
      </p>
      <p>
        If you are unhappy with how we have handled your data, please tell us
        first so we can try to put it right. You also have the right to
        complain to the{" "}
        <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
          Information Commissioner&rsquo;s Office
        </a>{" "}
        in the UK or, in Nigeria, to the{" "}
        <a href="https://ndpc.gov.ng" target="_blank" rel="noopener noreferrer">
          Nigeria Data Protection Commission
        </a>
        .
      </p>

      <h2>9. Security</h2>
      <p>
        We use appropriate technical and organisational measures to protect
        personal data, including encrypted connections to our website and
        restricting access to people who need it.
      </p>

      <h2>10. Children</h2>
      <p>Our website and services are intended for adults and are not aimed at children under 18.</p>

      <h2>11. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The date at the top shows
        when it was last changed. Please also read our{" "}
        <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>.
      </p>
    </LegalPage>
  );
}
