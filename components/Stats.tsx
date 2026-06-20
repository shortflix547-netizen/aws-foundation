"use client";

import { useEffect, useState } from "react";

function Counter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;

    const duration = 2000;
    const increment = target / (duration / 20);

    const timer = setInterval(() => {
      start += increment;

      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section id="impact" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-green-700">
            Our Impact
          </h2>

          <p className="text-gray-600 mt-3">
          Since 2022, Azad Social Welfare Foundation has been actively working across three districts of Jharkhand—Ranchi, Lohardaga, and West Singhbhum—covering 8 blocks and reaching approximately 10,000 rural families through its community-driven development initiatives.

          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition">
            <h2 className="text-4xl font-bold text-green-700">
              Since 2022
            </h2>
            <p className="mt-2 text-gray-600">
              Serving Communities
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition">
            <h2 className="text-4xl font-bold text-green-700">
             <Counter target={3} />
            </h2>
            <p className="mt-2 text-gray-600">
              Districts Covered
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition">
            <h2 className="text-4xl font-bold text-green-700">
             <Counter target={8} />
            </h2>
            <p className="mt-2 text-gray-600">
             Blocks Reached
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition">
            <h2 className="text-4xl font-bold text-green-700">
             <Counter target={10000} suffix="+" />
            </h2>
            <p className="mt-2 text-gray-600">
            Rural Families Impacted
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}