import { FaMapMarkerAlt, FaPhone, FaTwitter, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
export default function Footer() {
  return (
    <footer className="bg-[#070707] mt-12 py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-gray-400">
        <div>
          <h4 className="font-semibold text-white">Fingertipe</h4>
          <p className="text-sm mt-2">Home</p>
          <p className="text-sm mt-2">Examples</p>
          <p className="text-sm mt-2">Pricing</p>
            <p className="text-sm mt-2">Updates</p>
        </div>

        <div>
          <h5 className="font-semibold text-white">Resources</h5>
          <ul className="mt-3 space-y-2">
            <li>Home</li>
            <li>Examples</li>
            <li>Pricing</li>
            <li>Updates</li>
          </ul>
        </div>

        <div>
          <h5 className="font-semibold text-white">About</h5>
          <ul className="mt-3 space-y-2">
             <li>Home</li>
            <li>Examples</li>
            <li>Pricing</li>
            <li>Updates</li>
          </ul>
        </div>

        <div>
          <h5 className="font-medium text-white">Contact</h5>
          <p className="flex items-center mt-3 gap-2">
          <FaMapMarkerAlt /> 7480 Mockingbird Hill undefined
          </p>
          <p className="flex items-center mt-2 gap-2">
          <FaPhone /> (239) 555-0108
          </p>
          <div className="flex items-center mt-3 gap-4 text-gray-400">
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>
</div>
    </footer>
  );
}
