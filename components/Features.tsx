import Image from "next/image";

export default function Features() {
  return (
    <section className="py-20">
      <h2 className="text-3xl font-semibold text-center mb-6 mt-0">FEATURES</h2>
       <p className="mt-2 text-white-400 max-w-2xl mx-auto">
        Most calendars are designed for teams. Slate is designed for freelancers who want a simple way to plan their schedule.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mt-10">
        <Image
          src="/images/Frame 20 (1).png"
          width={600}
          height={400}
          alt="Features"
          className="rounded-lg"
        />

        <div className="space-y-6">
          <div>
            <h3 className="font-semibold">A single source of truth</h3>
            <p className="text-gray-400">All your work is in one place.</p>
          </div>

          <div>
            <h3 className="font-semibold">Intuitive interface</h3>
            <p className="text-gray-400">Team members collaborate easily.</p>
          </div>

          <div>
            <h3 className="font-semibold">Integrations</h3>
            <p className="text-gray-400">Connect tools with one click.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
