export default function Testimonials() {
  const testimonials = [
    {
      name: "Amina Begum",
      role: "Education Beneficiary",
      text: "Thanks to Azad Welfare Foundation, my daughter could continue her education and achieve her dreams.",
    },
    {
      name: "Ramesh Kumar",
      role: "Village Resident",
      text: "The healthcare camp organized by the foundation helped hundreds of people in our village.",
    },
    {
      name: "Sana Parveen",
      role: "Skill Training Student",
      text: "I learned computer skills through the foundation and now have a stable job.",
    },
  ];

  return (
    <section id="testimonials">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-green-700">
            What People Say
          </h2>

          <p className="mt-4 text-gray-600">
            Real stories from beneficiaries and volunteers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition"
            >
              <div className="text-yellow-500 text-2xl mb-4">
                ★★★★★
              </div>

              <p className="text-gray-600">
                "{item.text}"
              </p>

              <div className="mt-6">
                <h3 className="font-bold text-green-700">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.role}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}