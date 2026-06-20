import Image from "next/image";
import {
  FaBriefcase,
  FaFemale,
  FaHeartbeat,
  FaBookOpen,
  FaLeaf,
} from "react-icons/fa";

export default function Programs() {
  const programs = [
    {
      title: "Livelihood Development",
      icon: <FaBriefcase className="text-5xl text-blue-500 mb-4" />,
      image: "/images/livelihood.jpg",
      points: [
        "Promoting sustainable income-generating activities.",
        "Supporting farmers, youth, and marginalized families through skill development and entrepreneurship.",
        "Enhancing agricultural productivity and market linkages.",
      ],
    },
    {
      title: "Women Empowerment",
      icon: <FaFemale className="text-5xl text-pink-500 mb-4" />,
      image: "/images/women.jpg",
      points: [
        "Strengthening Self-Help Groups (SHGs).",
        "Promoting women's leadership, financial literacy, and entrepreneurship.",
        "Encouraging active participation of women in community decision-making processes.",
      ],
    },
    {
      title: "Health & Nutrition",
      icon: <FaHeartbeat className="text-5xl text-red-500 mb-4" />,
      image: "/images/healthcare.jpg",
      points: [
        "Conducting health awareness campaigns.",
        "Promoting nutrition, sanitation, and preventive healthcare practices.",
        "Facilitating access to quality healthcare services in rural areas.",
      ],
    },
    {
      title: "Education & Skill Development",
      icon: <FaBookOpen className="text-5xl text-green-600 mb-4" />,
      image: "/images/education.jpg",
      points: [
        "Supporting quality education for children and youth.",
        "Promoting digital literacy and vocational training.",
        "Encouraging lifelong learning and capacity building.",
      ],
    },
    {
      title: "Rural Development",
      icon: <FaLeaf className="text-5xl text-emerald-500 mb-4" />,
      image: "/images/rural.jpg",
      points: [
        "Strengthening community institutions and local governance.",
        "Supporting natural resource management and environmental sustainability.",
        "Facilitating infrastructure and community development initiatives.",
      ],
    },
  ];

  return (
    <section id="programs" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Our Programs
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              {program.icon}

              <Image
                src={program.image}
                alt={program.title}
                width={400}
                height={250}
                className="rounded-xl mb-4 w-full h-56 object-cover"
              />

              <h3 className="text-2xl font-bold text-green-700 mb-4">
                {program.title}
              </h3>

              <ul className="space-y-2 text-gray-600">
                {program.points.map((point, idx) => (
                  <li key={idx} className="flex">
                    <span className="mr-2 text-green-600">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}