"use client";

const PRIMARY_COLOR = "#16251C";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-10" style={{ color: PRIMARY_COLOR }}>Privacy Policy</h1>
        <p className="text-gray-500 mb-12">Last Updated: April 20, 2026</p>

        <div className="prose prose-lg max-w-none text-gray-600 space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>1. Information We Collect</h2>
            <p>
              We collect information you provide directly to us, such as when you create an account, complete a trade, or communicate with us. This may include your name, email address, company details, and financial information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>2. How We Use Your Information</h2>
            <p>
              We use the information we collect to provide, maintain, and improve our services, to process transactions, to communicate with you, and to protect the security of our platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>3. Information Sharing</h2>
            <p>
              We do not share your personal information with third parties except as described in this policy. We may share information with verified partners you trade with, or with service providers who perform services on our behalf.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>4. Data Security</h2>
            <p>
              We take reasonable measures to protect your personal information from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>5. Your Choices</h2>
            <p>
              You may update or correct your account information at any time by logging into your account settings. You may also contact us to request access to or deletion of your personal information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>6. Cookies</h2>
            <p>
              We use cookies and similar technologies to collect information about your interactions with the platform and to personalize your experience. Please see our Cookie Policy for more information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>7. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at privacy@getfertilizer.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
