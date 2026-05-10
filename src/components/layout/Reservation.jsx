import { useState } from 'react';

const Reservation = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, you would send this data to a database here
  };

  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-3xl mx-auto bg-gray-50 rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-secondary">Book a Table</h2>
          <p className="text-gray-500 mt-2">Reserve your spot for an unforgettable dining experience.</p>
        </div>

        {submitted ? (
          <div className="bg-green-100 text-green-700 p-6 rounded-xl text-center animate-bounce">
            <h3 className="font-bold text-xl">Reservation Received!</h3>
            <p>We look forward to seeing you soon.</p>
            <button onClick={() => setSubmitted(false)} className="mt-4 text-sm underline">Book another table</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="text" placeholder="Your Name" required className="p-3 rounded-xl border border-gray-200 focus:outline-primary" />
            <input type="email" placeholder="Email Address" required className="p-3 rounded-xl border border-gray-200 focus:outline-primary" />
            <input type="date" required className="p-3 rounded-xl border border-gray-200 focus:outline-primary" />
            <select className="p-3 rounded-xl border border-gray-200 focus:outline-primary">
              <option>2 People</option>
              <option>4 People</option>
              <option>6+ People</option>
            </select>
            <button type="submit" className="md:col-span-2 bg-primary text-white font-bold py-4 rounded-xl hover:bg-red-600 transition shadow-md">
              Confirm Reservation
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Reservation;