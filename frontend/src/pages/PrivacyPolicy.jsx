import React from "react";

const PrivacyPolicy = ({ compact = false }) => {
  const updated = "29 November 2026";

  return (
    <main className={compact ? "bg-white text-gray-800" : "min-h-screen bg-white text-gray-800"}>
            {!compact && (
        <section className="bg-gradient-to-br from-teal-50 to-cyan-50 py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-teal-600 font-semibold mb-3">AASHWASHAN</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Privacy Policy
            </h1>
            <p className="text-gray-600">
              Your privacy matters to us. Here is how we collect, use and
              protect your information.
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Last updated: {updated}
            </p>
          </div>
        </section>
      )}

      <article className={compact ? "px-4 py-6 space-y-6 leading-7" : "max-w-4xl mx-auto px-4 py-12 space-y-9 leading-7"}>
        <section>
          <h2 className="text-2xl font-semibold mb-3">1. About This Policy</h2>
          <p>
            This Privacy Policy explains how Aashwashan, operated by
            Subconscious Health Private Limited ("Aashwashan", "we", "us"
            or "our"), collects, uses, stores and shares information when
            you visit or use our website and services.
          </p>
          <p className="mt-3">
            By using our website, you acknowledge that you have read this
            policy. Where consent is required by applicable law, we will
            seek it separately.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">2. Information We Collect</h2>
          <p>Depending on how you use our services, we may collect:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>
              <strong>Account information:</strong> Name, email address,
              password (stored in hashed form) and account details.
            </li>
            <li>
              <strong>Appointment information:</strong> Name, email,
              phone number, selected therapist or service, preferred date
              and time, and any message you choose to share.
            </li>
            <li>
              <strong>Contact information:</strong> Details and messages
              submitted through our contact forms.
            </li>
            <li>
              <strong>Self-assessment information:</strong> Assessment
              answers, scores, result categories and, where provided,
              details such as name, age, gender, city and phone number.
            </li>
            <li>
              <strong>Community information:</strong> Posts, titles,
              comments or other content you submit through community
              features. Anonymous posting options may be available.
            </li>
            <li>
              <strong>Payment information:</strong> Order IDs, payment
              references, amount, payment status and related transaction
              details. Payment credentials are handled by the payment
              provider and are not intended to be stored by us.
            </li>
            <li>
              <strong>Technical information:</strong> Website usage,
              analytics events, device or browser information and
              information collected through cookies or similar technologies,
              where enabled.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">3. How We Use Your Information</h2>
          <p>We may use your information to:</p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>Create and manage user accounts.</li>
            <li>Receive and coordinate appointment requests.</li>
            <li>Connect you with therapists and provide requested services.</li>
            <li>Send appointment updates, confirmations and reminders.</li>
            <li>Process and verify payments where applicable.</li>
            <li>Provide self-assessment results and website features.</li>
            <li>Respond to enquiries and provide customer support.</li>
            <li>Maintain website security and prevent misuse.</li>
            <li>Understand website usage and improve our services.</li>
            <li>Meet legal and regulatory requirements.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">4. Mental Health and Sensitive Information</h2>
          <p>
            Some information you choose to share through appointments,
            messages, self-assessments or community features may relate
            to your mental health or personal well-being.
          </p>
          <p className="mt-3">
            We use such information to provide the features or services
            you request, manage your interactions with Aashwashan and
            improve service delivery. Please share only information that
            is necessary for your request.
          </p>
          <p className="mt-3">
            Website self-assessments are informational tools and should
            not be treated as a medical diagnosis or a substitute for
            professional evaluation.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">5. Sharing Information With Service Providers</h2>
          <p>
            We may share relevant information with service providers
            who help us operate our website and deliver our services.
            Depending on the feature being used, these may include:
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>
              <strong>Hosting and infrastructure providers:</strong> To
              host our website, backend and databases.
            </li>
            <li>
              <strong>Supabase:</strong> For database and related
              application infrastructure.
            </li>
            <li>
              <strong>Brevo:</strong> To support transactional email
              communications.
            </li>
            <li>
              <strong>Twilio:</strong> To facilitate WhatsApp messages
              such as booking updates and reminders, where enabled.
            </li>
            <li>
              <strong>Razorpay:</strong> To process and verify payments
              where its payment integration is enabled.
            </li>
            <li>
              <strong>Google Analytics and Google services:</strong> To
              understand website usage and measure relevant events,
              where enabled.
            </li>
            <li>
              <strong>Online meeting providers:</strong> To generate
              meeting links for online sessions, where applicable.
            </li>
          </ul>
          <p className="mt-3">
            These providers may process information under their own
            privacy policies and applicable terms. We do not sell your
            personal information.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">6. Cookies and Analytics</h2>
          <p>
            Our website may use cookies, local storage and similar
            technologies for authentication, website functionality,
            analytics and performance measurement.
          </p>
          <p className="mt-3">
            Google Analytics or other Google measurement tools may
            collect information about interactions with our website
            where configured. You can manage cookies through your
            browser settings. Blocking certain technologies may affect
            some website features.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">7. Data Storage and Security</h2>
          <p>
            We use technical and organisational measures intended to
            protect personal information against unauthorised access,
            alteration, disclosure or destruction. Account passwords
            are stored in hashed form.
          </p>
          <p className="mt-3">
            However, no method of internet transmission or electronic
            storage is completely secure. We cannot guarantee absolute
            security of information.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">8. Data Retention</h2>
          <p>
            We retain personal information for as long as reasonably
            necessary to provide requested services, maintain relevant
            records, resolve disputes and meet applicable legal
            obligations. Retention periods may differ depending on
            the type of information and purpose for which it was collected.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">9. Your Choices and Rights</h2>
          <p>
            Subject to applicable law, you may request access to,
            correction of or deletion of your personal information.
            You may also withdraw consent where processing is based
            on consent.
          </p>
          <p className="mt-3">
            To make a privacy-related request, contact us using the
            details below. We may need to verify your identity before
            processing certain requests. Some information may need to
            be retained where required by law.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">10. Third-Party Websites</h2>
          <p>
            Our website may contain links to third-party websites or
            services. Their privacy practices are governed by their
            own policies. We encourage you to review those policies
            before sharing information with them.
          </p>
        </section>

                <section>
          <h2 className="text-2xl font-semibold mb-3">11. Children's Privacy</h2>
          <p>
            Our services may be available to both adults and minors.
            Where services are provided to a minor, appropriate
            consent and involvement of a parent or legal guardian
            will be required. We handle personal information relating
            to minors in accordance with applicable laws and our
            privacy practices.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">12. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to
            reflect changes in our services, practices or legal
            requirements. The updated version will be published on
            this page with a revised update date.
          </p>
        </section>

        <section className="bg-teal-50 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-3">13. Contact Us</h2>
          <p>
            If you have questions, concerns or requests regarding
            this Privacy Policy or your personal information,
            contact us:
          </p>
          <p className="mt-4 font-semibold">Subconscious Health Private Limited (Aashwashan)</p>
          <p className="mt-2">
            Email:{" "}
            <a className="text-teal-700 underline" href="mailto:care@aashwashan.com">
              care@aashwashan.com
            </a>
          </p>
          <p>Address: 1289/6, Near Market Committee, Ambala City, Haryana, India.</p>
          <p className="mt-3">
            Website:{" "}
            <a className="text-teal-700 underline" href="https://aashwashan.com/">
              https://aashwashan.com/
            </a>
          </p>
        </section>
      </article>
    </main>
  );
};

export default PrivacyPolicy;
