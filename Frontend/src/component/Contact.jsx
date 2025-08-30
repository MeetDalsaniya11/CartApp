import React from 'react';

function Contact() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <h2 className="text-center mb-4">Contact Us</h2>
          <div className="mb-3">
            <p><strong>Email:</strong> contact@store.com</p>
            <p><strong>Phone:</strong> +91 9595959595</p>
          </div>
          <form>
            <div className="mb-3">
              <label className="form-label">Name:</label>
              <input type="text" name="name" className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email:</label>
              <input type="email" name="email" className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Message:</label>
              <textarea name="message" className="form-control" rows="4" required></textarea>
            </div>
            <div className="d-grid">
              <button type="submit" className="btn btn-primary">Send</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
