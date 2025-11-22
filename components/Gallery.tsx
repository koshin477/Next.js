import Image from "next/image";

export default function Gallery() {
  const images = [
    "/images/Card (3).png",
    "/images/Card (4).png",
    "/images/Card (5).png",
    "/images/Card (6).png",
    "/images/Card (7).png", // index 4
    "/images/Card (8).png",
    "/images/Card (9).png", // index 6
  ];

  return (
    <section className="py-20">
      <h2 className="text-2xl font-semibold text-center mb-6">Gallery</h2>

      <p className="mt-2 text-white-400 max-w-2xl mx-auto text-center">
       We focus on ergonomics and meeting you where you work. 
It's only a keystroke away.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
        {images.map((src, i) => {
          let width = 400;
          let height = 300;

          // Custom width/height for 7th image (index 4)
          if (i === 4) {
            width = 395;
            height = 285;
          }

          // Custom width/height for 9th image (index 6)
          if (i === 6) {
            width = 801;
            height = 285;
          }

          return (
            <div key={i} className="overflow-hidden rounded-lg">
              <Image
                src={src}
                width={width}
                height={height}
                alt={`Gallery ${i}`}
                className="object-cover"
              />
            </div>
          );
        })}
      </div>

      <div className="text-center mt-6">
        <button className="border px-4 py-2 rounded">See More</button>
      </div>
    </section>
  );
}
