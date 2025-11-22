import Image from "next/image";

export default function Testimonials() {
const data = [
{
name: "Claire Bell",
designation:"Designer",
text: "Slate helps you see how many more days you need to work to reach your financial goal for the month and year.Slate helps you see how many more days you need to work to reach your financial goal for the month and year.",
image: "/images/Ellipse 2.png"
},
{
name: "Francisco Lane",
designation:"Designer",
text: "Slate helps you see how many more days you need to work to reach your financial goal for the month and year.Slate helps you see how many more days you need to work to reach your financial goal for the month and year.",
image: "/images/Ellipse 2 (2).png"
},
{
name: "Ralph Fisher",
designation:"Designer",
text: "Slate helps you see how many more days you need to work to reach your financial goal for the month and year.Slate helps you see how many more days you need to work to reach your financial goal for the month and year.",
image: "/images/Ellipse 2 (1).png"
},
{
name: "Jorge Murphy",
designation:"Designer",
text: "Slate helps you see how many more days you need to work to reach your financial goal for the month and year.Slate helps you see how many more days you need to work to reach your financial goal for the month and year.",
image: "/images/Ellipse 2 (3).png"
},
];

return ( <section className="py-20"> <h2 className="text-2xl font-semibold text-center mb-8">Testimonials</h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">  
    {data.map((c, i) => (  
      <div key={i} className="bg-white/5 border-2 p-6 rounded-lg flex items-start gap-6 h-[250px]">  
        <Image  
          src={c.image}  
          width={50}  
          height={50}  
          alt={c.name}  
          className="shrink-0 rounded-full"  
        />  

        <div>  
          <div className="font-semibold">{c.name}</div>  
          <div className="text-sm text-gray-400">{c.designation}</div>  
          <p className="text-gray-300 mt-2">{c.text}</p>  
        </div>  
      </div>  
    ))}  
  </div>  
</section>  
);
}
