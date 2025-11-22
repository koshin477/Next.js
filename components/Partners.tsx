export default function Partners() {
  const logos = [
     "/images/Brands.png",
  ];

  return (
    <section className="py-20">
      <h3 className="text-2xl font-semibold text-center mb-6">Partners</h3>
      <p className="mt-2 text-white-400 max-w-2xl mx-auto text-center">
       We focus on ergonomics and meeting you where you work. 
It's only a keystroke away.
      </p>



      <div className="flex items-center justify-center gap-12 opacity-80 mt-10">
        {logos.map((src, i) => (
          <img key={i} src={src} className="h-10" alt="partner" />
        ))}
        
      </div>
      <div className="flex justify-center mt-4">
  <button className="bg-indigo-600 px-4 py-2 rounded text-white">
    All Partners
  </button>
</div>

    </section>
  );
}
