"use client";

export default function Footer() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
  };

  return (
    <footer
      id="contact"
      className="bg-black text-white py-16"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Info */}

          <div>
            <h2 className="text-3xl font-bold text-green-500">
              Azad Social Welfare Foundation
            </h2>

            <p className="mt-4 text-gray-300">
              Empowering communities through
              education, healthcare and
              sustainable development.
            </p>

            <div className="mt-8 space-y-3 text-gray-400">

              <p>
                📍 Village Upper Konki Pithoria,
Ranchi, Jharkhand - 834006
              </p>

              <p>
                📧 info.aswf@gmail.com
              </p>

              <p>
                📞 +91 7261070507
              </p>

            </div>
          </div>

          {/* Contact Form */}

          <div>
            <h3 className="text-2xl font-bold mb-6">
              Contact Us
            </h3>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full p-4 rounded-xl text-black"
              />

              <input
                type="email"
                placeholder="Your Email"
                required
                className="w-full p-4 rounded-xl text-black"
              />

              <textarea
                placeholder="Your Message"
                rows={5}
                required
                className="w-full p-4 rounded-xl text-black"
              />

              <button
                type="submit"
                className="bg-green-600 px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>

        <hr className="my-10 border-gray-800" />

        <div className="text-center">

          <div className="flex justify-center gap-6 mb-4">

            <a href="#">
              Facebook
            </a>

            <a href="#">
              Instagram
            </a>

            <a href="#">
              LinkedIn
            </a>

            <a href="#">
              YouTube
            </a>

          </div>

          <p className="text-gray-500 text-sm">
            © 2026 Azad Social Welfare Foundation.
            All Rights Reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}