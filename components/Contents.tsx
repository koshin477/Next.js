import Image from "next/image";
export default function Contents() {
  return (
    <section className="py-20">
      <h2 className="text-4xl font-semibold text-center mb-8">Contents</h2>
      <p className="mt-2 text-white-400 max-w-2xl mx-auto">
        We focus on ergonomics and meeting you where you work. 
It's only a keystroke away.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
        <div className="bg-white p-8 rounded-xl">
          <h3 className="text-black font-semibold mb-2">Work</h3>
          <p className="text-black">Ever wondered if you're too reliant on a client for work? Slate helps you identify.</p>
          <button className="mt-4 bg-indigo-600 px-4 py-2 rounded">Sign Up</button>
                  <Image
                    src="/images/Macbook Pro.png"
                    width={1200}
                    height={600}
                    alt="Hero Image"
                    className="rounded-xl shadow-2xl"
                  />
        </div>

        <div className="bg-white p-8 rounded-xl">
          <h3 className="text-black font-semibold mb-2">Design with real data</h3>
          <p className="text-black">Ever wondered if you're too reliant on a client for work? Slate helps you identify.</p>
          <button className="mt-4 bg-indigo-600 px-4 py-2 rounded">
            Try For Free
          </button>
          <Image
                    src="/images/Boards Notifications.png"
                    width={1200}
                    height={600}
                    alt="Hero Image"
                    className="rounded-xl shadow-2xl"
                  />
        </div>
      </div>
    </section>
  );
}
