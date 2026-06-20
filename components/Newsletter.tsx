"use client";

export default function Newsletter() {
  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();
    alert("Subscribed Successfully!");
  };

  return (
    <section className="py-20 bg-green-700 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold">
          Stay Updated
        </h2>

        <p className="mt-4">
          Subscribe to receive updates about our projects and impact.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col md:flex-row gap-4"
        >
          <input
            type="email"
            required
            placeholder="Enter your email"
            className="flex-1 p-4 rounded-xl text-black"
          />

          <button
            type="submit"
            className="bg-white text-green-700 px-8 py-4 rounded-xl font-bold"
          >
            Subscribe
          </button>
        </form>

      </div>
    </section>
  );
}