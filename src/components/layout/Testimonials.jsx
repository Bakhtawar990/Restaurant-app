const Testimonials = () => {
  const reviews = [
    { id: 1, name: "Sarah J.", text: "The best burger I've had in years! Fast delivery too.", stars: 5 },
    { id: 2, name: "Mark Wilson", text: "Incredible pizza crust. My go-to place for Friday nights.", stars: 5 },
    { id: 3, name: "Emily Chen", text: "Healthy options that actually taste amazing. 10/10!", stars: 4 },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map(review => (
            <div key={review.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(review.stars)].map((_, i) => <span key={i}>★</span>)}
              </div>
              <p className="text-gray-600 italic mb-6">"{review.text}"</p>
              <p className="font-bold text-secondary">— {review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;