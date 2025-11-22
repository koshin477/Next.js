import Image from "next/image";

export default function Hero() {
  return (
    <section className="text-center py-20">
      <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
        Work at the speed 
        of thought
      </h1>

      <p className="mt-4 text-white-400 max-w-2xl mx-auto">
        Most calendars are designed for teams. Slate is designed for 
        freelancers who want a simple way to plan their schedule.
      </p>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button className="bg-indigo-600 px-6 py-3 rounded-lg">Try For Free</button>
        <button className="border border-gray-700 px-6 py-3 rounded-lg text-gray-200">
          Learn More
        </button>
      </div>

      <div className="mt-12">
        <Image
          src="/images/screens.png"
          width={1200}
          height={600}
          alt="Hero Image"
          className="rounded-xl shadow-2xl"
        />
      </div>
    </section>
  );
}
