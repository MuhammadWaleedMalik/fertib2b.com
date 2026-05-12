"use client";

const PRIMARY_COLOR = "#16251C";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-10" style={{ color: PRIMARY_COLOR }}>Terms of Service</h1>
        <p className="text-gray-500 mb-12">Last Updated: April 20, 2026</p>

        <div className="prose prose-lg max-w-none text-gray-600 space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>1. Acceptance of Terms</h2>
            <p>
              By accessing or using the FertiB2B platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>2. User Registration & Verification</h2>
            <p>
              To use certain features of the platform, you must register for an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete. All users must undergo our verification process.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>3. Marketplace Transactions</h2>
            <p>
              FertiB2B acts as a facilitator for transactions between buyers and sellers. We are not a party to the actual sales contracts between users. Users are responsible for fulfilling their obligations under any sales agreement reached through the platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>4. Fees and Payments</h2>
            <p>
              Certain services on the platform may be subject to fees. You agree to pay all applicable fees as described on the platform at the time of the transaction.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>5. Prohibited Conduct</h2>
            <p>
              You agree not to use the platform for any unlawful purpose or in any way that could damage, disable, overburden, or impair the platform. This includes, but is not limited to, fraudulent activities, harassment, or the distribution of malware.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>6. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, FertiB2B shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>7. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms of Service at any time. Your continued use of the platform after any such changes constitutes your acceptance of the new terms.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
