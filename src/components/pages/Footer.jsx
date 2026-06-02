export default function Footer() {
  return (
    <footer className="w-full bg-[#102C2E] py-14 text-[#F8F6F2]">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-6 md:grid-cols-4 md:px-10">
        <div className="md:col-span-2">
          <h3 className="text-2xl font-semibold">Smart Foundation</h3>

          <p className="mt-4 max-w-[520px] leading-relaxed text-[#F8F6F2]/65">
            A non-profit educational and social reform organization committed to
            self-awareness, skill development, mental wellbeing and equitable
            learning opportunities.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-[#B58B4C]">Explore</h4>
          <ul className="mt-4 space-y-3 text-sm text-[#F8F6F2]/65">
            <li>About Foundation</li>
            <li>Our Initiatives</li>
            <li>Impact Gallery</li>
            <li>President’s Message</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-[#B58B4C]">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-[#F8F6F2]/65">
            <li>Email: info@smartfoundation.org</li>
            <li>Phone: +91 XXXXX XXXXX</li>
            <li>India</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-[1280px] border-t border-white/10 px-6 pt-6 text-sm text-[#F8F6F2]/50 md:px-10">
        © {new Date().getFullYear()} Smart Foundation. All rights reserved.
      </div>
    </footer>
  );
}
