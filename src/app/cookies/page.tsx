"use client";

const PRIMARY_COLOR = "#16251C";

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-10" style={{ color: PRIMARY_COLOR }}>Cookie Policy</h1>
        <p className="text-gray-500 mb-12">Last Updated: April 20, 2026</p>

        <div className="prose prose-lg max-w-none text-gray-600 space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>1. What Are Cookies?</h2>
            <p>
              Cookies are small text files that are stored on your device when you visit a website. They are widely used to make websites work or work more efficiently, as well as to provide information to the owners of the site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>2. How We Use Cookies</h2>
            <p>
              We use cookies to understand how you use our platform, to remember your preferences, and to improve your overall experience. This includes essential cookies for security and session management, as well as analytics and functional cookies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>3. Types of Cookies We Use</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Essential Cookies:</strong> Necessary for the platform to function correctly.</li>
              <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with the platform.</li>
              <li><strong>Functional Cookies:</strong> Allow the platform to remember choices you make.</li>
              <li><strong>Targeting Cookies:</strong> Used to deliver relevant advertisements to you.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>4. Managing Cookies</h2>
            <p>
              Most web browsers allow you to control cookies through their settings. You can choose to block or delete cookies, but this may affect your ability to use certain features of the platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>5. Third-Party Cookies</h2>
            <p>
              We may also use third-party cookies from service providers like Google Analytics to help us analyze platform usage and performance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>6. Changes to This Policy</h2>
            <p>
              We may update our Cookie Policy from time to time. Any changes will be posted on this page with an updated "Last Updated" date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>7. Contact Us</h2>
            <p>
              If you have any questions about our Cookie Policy, please contact us at cookies@getfertilizer.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
