import React from 'react'
import '../../styles/App.css'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Chen',
      band: '8.0',
      text: 'Examy helped me achieve my target band of 8.0! The realistic tests and instant feedback were game-changers.',
    },
    {
      name: 'Marcus Johnson',
      band: '7.5',
      text: 'As a working professional, I needed flexible practice options. Examy mobile tests were perfect for my commute.',
    }
  ]

  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">What Our Students Say</h2>
        <div className="testimonials-container">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-content">
                <div className="quote-icon">
                  <i className="fas fa-quote-left"></i>
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>{testimonial.name}</h4>
                    <p>Band {testimonial.band}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials