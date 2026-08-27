"use client";

import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      position: "Software Engineer",
      content: "IPS Manpower helped me secure a position in Dubai with a competitive salary. Their support throughout the visa process was excellent.",
      rating: 5,
    },
    {
      name: "Sunita Sharma",
      position: "Nurse",
      content: "The team at IPS was professional and supportive throughout my application process. I'm now working in Australia and couldn't be happier.",
      rating: 5,
    },
    {
      name: "Anup Thapa",
      position: "Hotel Manager",
      content: "From documentation to interview preparation, IPS Manpower provided exceptional guidance. I highly recommend their services.",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-ips-neutral">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-ips-blue-light text-ips-blue-dark text-sm font-medium mb-3">
            Testimonials
          </span>
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">
            Hear from candidates who have successfully found employment through our services.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-elegant relative">
              <div className="absolute top-6 right-6 text-ips-blue opacity-20">
                <Quote size={48} />
              </div>
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <blockquote className="text-ips-neutral-800 mb-6 relative z-10">
                {testimonial.content}
              </blockquote>

              <footer className="pt-4 border-t border-ips-neutral-200">
                <p className="text-lg font-display font-medium text-ips-neutral-900">
                  {testimonial.name}
                </p>
                <p className="text-sm text-ips-neutral-800/80">
                  {testimonial.position}
                </p>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
