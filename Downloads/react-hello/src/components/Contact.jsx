import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    body: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="contact">
      <h1>Contact Us</h1>

      <form onSubmit={handleSubmit} className="contact-form">
        <label>
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Subject
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Message
          <textarea
            name="body"
            value={formData.body}
            onChange={handleChange}
            rows="4"
            required
          />
        </label>

        <button type="submit">Send Message</button>
      </form>

      {submitted && (
        <div className="preview">
          <h4>Live Preview (Two-Way Binding)</h4>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Subject:</strong> {formData.subject}</p>
          <p><strong>Message:</strong> {formData.body}</p>
        </div>
      )}
    </div>
  )
}

export default Contact
