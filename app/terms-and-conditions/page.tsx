import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage/LegalPage";

// DRAFT: to be reviewed by a solicitor before publishing. Kept out of search
// results (noindex) and out of the sitemap until it has been approved.
// TODO before approval: fill in the company number and registered office, and
// confirm the cancellation, refund and transfer rules in sections 6 to 8.
export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms that apply when you use the ValueHut Consulting website or book one of our classes.",
  alternates: {
    canonical: "https://www.valuehut.co/terms-and-conditions",
  },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" lastUpdated="2 December 2026">
      <p>
        These terms apply when you use www.valuehut.co or book a place on one of
        our classes. Please read them before booking. By completing a booking
        you agree to them.
      </p>

      <h2>1. About us</h2>
      <p>
        This website is run by ValueHut Consulting Limited (&ldquo;ValueHut&rdquo;,
        &ldquo;we&rdquo;, &ldquo;us&rdquo;), a company registered in England and
        Wales (company number [COMPANY NUMBER]), with its registered office at
        [REGISTERED OFFICE ADDRESS]. Our VAT registration number is 206285618.
        You can contact us at{" "}
        <a href="mailto:info@valuehut.co">info@valuehut.co</a>.
      </p>
      <p>
        In these terms, &ldquo;you&rdquo; means the person or organisation making
        the booking, and &ldquo;attendee&rdquo; means each person attending a
        class.
      </p>

      <h2>2. What these terms cover</h2>
      <p>
        These terms cover public classes booked through our website or by
        invoice. Consulting, private or bespoke training, and talent matching
        work are covered by a separate written agreement, which takes priority
        over these terms if the two conflict.
      </p>

      <h2>3. Booking</h2>
      <p>
        When you book, we will email you to confirm we have received your
        booking. A contract between us is formed when we send that confirmation.
        An attendee&rsquo;s place is guaranteed once full payment has been
        received.
      </p>
      <p>
        Please check your booking details carefully and tell us straight away if
        anything is wrong.
      </p>

      <h2>4. Prices and discounts</h2>
      <p>
        The price of a class is shown on its booking page and confirmed at
        checkout. For bookings from the United Kingdom, VAT is added at the
        current rate (currently 20%). Discount codes must be entered at
        checkout, cannot be added after booking, cannot be combined unless we
        say so, and have no cash value.
      </p>
      <p>
        If we have made an obvious pricing error, we will contact you before
        accepting the booking. You can then confirm at the correct price or
        cancel for a full refund.
      </p>

      <h2>5. Payment</h2>
      <ul>
        <li>
          <strong>Card:</strong> payment is taken in full at the time of booking.
          Card payments are processed securely by Stripe.
        </li>
        <li>
          <strong>Invoice:</strong> payment is due at least 14 days before the
          class starts. If the class starts in less than 14 days, payment is
          due immediately. We hold places until payment is due and may release
          them if payment has not been received by then.
        </li>
      </ul>

      <h2>6. Cancelling your booking</h2>
      <h3>Your legal right to cancel (individuals only)</h3>
      <p>
        If you are booking as an individual and not for a business, you have a
        legal right to cancel within 14 days of the date of our confirmation
        email, for a full refund. If you ask us to provide a class that starts
        within those 14 days and then cancel, we may deduct an amount for the
        part of the class already delivered. This right does not apply to
        bookings made by a business.
      </p>
      <h3>Our cancellation policy (all bookings)</h3>
      <ul>
        <li>
          More than 14 days before the class starts: you can cancel for a full
          refund, or transfer to another date at no charge.
        </li>
        <li>
          14 days or less before the class starts: we cannot offer a refund, but
          you can transfer once to another date of the same class within 6
          months, or send a substitute attendee.
        </li>
        <li>
          Attendees who do not attend, or who leave part-way through a class,
          are not entitled to a refund.
        </li>
      </ul>
      <p>
        To cancel or transfer, email{" "}
        <a href="mailto:info@valuehut.co">info@valuehut.co</a>. Refunds are paid
        to the original payment method within 14 days.
      </p>

      <h2>7. Substitutions</h2>
      <p>
        You may send a different attendee in place of the one booked at any
        time before the class starts, at no charge. Please tell us the new
        attendee&rsquo;s name and email address so we can send joining details.
      </p>

      <h2>8. Changes or cancellation by us</h2>
      <p>
        We may need to reschedule or cancel a class, for example if too few
        people have booked or the trainer is unable to attend. If we do, we
        will tell you as soon as we can and you can choose a full refund or a
        transfer to another date.
      </p>
      <p>
        We are not responsible for travel, accommodation or other costs you
        have arranged for a class, so we recommend booking refundable travel.
      </p>

      <h2>9. Attending a class</h2>
      <ul>
        <li>
          Classes are delivered virtually or in person, as shown on the class
          page. We will send joining details before the class.
        </li>
        <li>
          Attendees must attend the whole class to receive any assessment
          access, certificate of attendance or PDU credits that come with it.
        </li>
        <li>
          We may ask an attendee to leave a class if their behaviour disrupts
          others. No refund is due in that case.
        </li>
      </ul>

      <h2>10. Assessments and certification</h2>
      <p>
        Some of our classes include access to an assessment run by Scrum.org.
        Assessments, attempts and certifications are provided by Scrum.org
        under its own terms, which we do not control. Passing an assessment is
        not guaranteed.
      </p>

      <h2>11. Course materials</h2>
      <p>
        Course materials are for the attendee&rsquo;s own use. They remain the
        property of ValueHut or our licensors, including Scrum.org, and must not
        be copied, shared or used to deliver training without our written
        permission.
      </p>

      <h2>12. Using our website</h2>
      <p>
        We try to keep the information on our website accurate and up to date,
        but we do not guarantee that it is complete or free of errors. Links to
        other websites are provided for your information; we are not
        responsible for their content.
      </p>

      <h2>13. Our responsibility to you</h2>
      <p>
        Nothing in these terms limits our liability for death or personal
        injury caused by our negligence, for fraud, or for anything else that
        cannot be limited by law.
      </p>
      <p>
        <strong>If you are booking for a business:</strong> our total liability
        to you in connection with a booking is limited to the price paid for
        that booking, and we are not liable for any loss of profit, business,
        revenue or opportunity, or any indirect or consequential loss.
      </p>
      <p>
        <strong>If you are booking as an individual:</strong> we are responsible
        for loss or damage you suffer that is a foreseeable result of us
        breaking these terms or failing to use reasonable care and skill. We
        are not responsible for loss that was not foreseeable, or for business
        losses.
      </p>

      <h2>14. Events outside our control</h2>
      <p>
        We are not responsible for delays or failures caused by events outside
        our reasonable control, such as illness, severe weather, transport
        disruption or technical failures. If this affects a class, section 8
        applies.
      </p>

      <h2>15. Your personal data</h2>
      <p>
        We use your personal data as described in our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>16. Changes to these terms</h2>
      <p>
        We may update these terms from time to time. The terms that apply to
        your booking are the ones published when you made it.
      </p>

      <h2>17. Governing law</h2>
      <p>
        These terms are governed by the law of England and Wales, and the
        courts of England and Wales have jurisdiction. If you are booking as an
        individual and live in Scotland or Northern Ireland, you may also bring
        proceedings in your local courts.
      </p>
    </LegalPage>
  );
}
