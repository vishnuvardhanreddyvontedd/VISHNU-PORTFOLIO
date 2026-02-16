export default function Skills() {
  return (
    <section className="bg-auto">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-semibold mb-10">Skills</h3>

        <div className="flex flex-wrap gap-6">
          {["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"].map(
            (skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-white border rounded-md text-sm"
              >
                {skill}
              </span>
              
            )
          )}
        </div>
      </div>
    </section>
  );
}
