import Image from "next/image";
export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6">
      <div className="mt-0">
              <Image
                src="/images/Rectangle 4.png"
                width={206}
                height={78}
                alt="Hero Image"
              />
            </div>

      <ul className="hidden md:flex gap-8 text-gray-300">
        <li>Home</li>
        <li>Product</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      <div className="flex items-center gap-4">
        <button className="hidden md:inline border border-gray-700 px-4 py-2 rounded">
          Log in
        </button>
      
      </div>
    </nav>
  );
}
