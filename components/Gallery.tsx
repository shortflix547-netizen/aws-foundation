import Image from "next/image";

export default function Gallery() {
  const galleryItems = [
    {
      image: "/images/gallery1.jpg",
      title: "Education Program",
    },
    {
      image: "/images/gallery2.jpg",
      title: "Medical Camp",
    },
    {
      image: "/images/gallery3.jpg",
      title: "Food Distribution",
    },
    {
      image: "/images/gallery4.jpg",
      title: "Skill Development",
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-green-700">
            Our Work
          </h2>

          <p className="mt-4 text-gray-600">
            Glimpses of our efforts in education,
            healthcare, food support and skill development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition"
            >
              <Image
                src={item.image}
                alt={item.title}
                width={500}
                height={350}
                className="w-full h-64 object-cover"
              />

              <div className="p-5">
                <h3 className="text-xl font-bold text-green-700">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}