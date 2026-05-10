const Footer = () => {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Column 1: Brand */}
        <div>
          <h3 className="text-2xl font-bold text-primary mb-4 tracking-tighter">
            FOOD<span className="text-white">EXPRESS</span>
          </h3>
          <p className="text-gray-400 leading-relaxed">
            Bringing the finest ingredients and culinary expertise straight to your table. Your satisfaction is our priority.
          </p>
        </div>

        {/* Column 2: Hours */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Opening Hours</h4>
          <ul className="text-gray-400 space-y-2">
            <li>Monday - Friday: 10:00 AM - 10:00 PM</li>
            <li>Saturday: 09:00 AM - 11:00 PM</li>
            <li>Sunday: Closed</li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
          <p className="text-gray-400">123 Street, Food City</p>
          <p className="text-gray-400">Phone: +1 234 567 890</p>
          <p className="text-gray-400">Email: hello@foodexpress.com</p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} FoodExpress. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;