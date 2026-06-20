"use client";

export default function Volunteer() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for joining as a volunteer!");
  };

  return (
    <section
      id="volunteer"
      className="py-24 bg-gray-50"
    >
      <div className="max-w-4xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-green-700">
            Become a Volunteer
          </h2>

          <p className="mt-4 text-gray-600">
            Join our mission and help transform lives through
            education, healthcare and community support.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl">
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <input
              type="text"
              placeholder="Full Name"
              required
              className="w-full p-4 border rounded-xl"
            />

            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full p-4 border rounded-xl"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              required
              className="w-full p-4 border rounded-xl"
            />

            <input
              type="text"
              placeholder="Skills (Teaching, Medical, IT, etc.)"
              required
              className="w-full p-4 border rounded-xl"
            />

            <button
              type="submit"
              className="w-full bg-green-700 text-white py-4 rounded-xl font-bold hover:bg-green-800 transition"
            >
              Join As Volunteer
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}