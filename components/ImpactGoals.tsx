export default function ImpactGoals() {
  const goals = [
    {
      title: "Education",
      progress: 75,
    },
    {
      title: "Healthcare",
      progress: 60,
    },
    {
      title: "Food Support",
      progress: 82,
    },
    {
      title: "Skill Training",
      progress: 55,
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-green-700">
            2026 Impact Goals
          </h2>

          <p className="mt-4 text-gray-600">
            Tracking our progress toward community development goals.
          </p>
        </div>

        <div className="space-y-8">
          {goals.map((goal, index) => (
            <div key={index}>
              <div className="flex justify-between mb-2">
                <span>{goal.title}</span>
                <span>{goal.progress}%</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-green-600 h-4 rounded-full"
                  style={{
                    width: `${goal.progress}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}