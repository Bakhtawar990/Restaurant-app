import Menu from '../components/menu/Menu';
import Reservation from '../components/layout/Reservation';
import Testimonials from '../components/layout/Testimonials';

const Home = () => {
  return (
    <main>
      <div className="bg-primary text-white text-center py-2 text-sm font-bold tracking-wide">
  🎉 FREE DELIVERY ON ORDERS OVER $50! 🍔
</div>
      {/* 1. HERO SECTION */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        <header className="relative h-[400px] rounded-3xl overflow-hidden mb-12 flex items-center justify-center text-center">
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1600" 
            className="absolute inset-0 w-full h-full object-cover brightness-50"
            alt="Hero Background"
          />
          <div className="relative z-10 px-4">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
              Fresh Food, <span className="text-primary">Delivered Fast.</span>
            </h1>
            <p className="text-white text-lg max-w-2xl mx-auto drop-shadow-md">
              Experience the best flavors in the city, delivered right to your doorstep.
            </p>
          </div>
        </header>

        {/* 2. MENU SECTION */}
        <Menu />
      </div>

      {/* 3. TESTIMONIALS SECTION */}
      <Testimonials />

      {/* 4. RESERVATION SECTION */}
      <div className="max-w-7xl mx-auto px-4 py-16" id="reservation">
        <Reservation />
      </div>
    </main>
  );
};

export default Home;