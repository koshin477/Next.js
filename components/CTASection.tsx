
import Image from "next/image";
export default function CTASection() {
  return (
    <section className="w-full flex justify-center py-20 bg-[#111]">
      <div className="bg-[#2b2b2b] rounded-3xl flex items-center justify-between px-16 py-14 max-w-6xl w-full shadow-xl">

        {/* Left */}
        <div className="max-w-md text-white">
          <h2 className="text-4xl font-light leading-snug">
            OpenType feature <br /> and Variable fonts
          </h2>

          <button className="mt-8 bg-[#3B5BFF] px-6 py-3 rounded-md font-medium">
            Try For Free
          </button>
        </div>

        {/* Right Image */}
        <div className="w-[380px]">
          <img
          
            src="images/Line_Chart_1.png"
            alt="Preview"
            className="h-[300px] rounded-2xl shadow-lg"
          />
        </div>

      </div>
    </section>
  );
}
