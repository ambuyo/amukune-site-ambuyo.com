import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { SEO } from '@/components/SEO'

export const Route = createFileRoute('/contact')({
  component: Contact,
})

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault()
    const form = e.currentTarget as HTMLFormElement
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString(),
    })
      .then(() => setSubmitted(true))
      .catch(() => setSubmitted(true))
  }

  return (
    <main>
      <SEO title="Contact — Victor Ambuyo" description="Get in touch with Victor Ambuyo." url="https://ambuyo.com/contact" />
      <h1>Contact</h1>
      <p>Email directly: <a href="mailto:hi@ambuyo.com">hi@ambuyo.com</a></p>

      {submitted ? (
        <p>Message sent. I'll get back to you soon.</p>
      ) : (
        <form
          name="contact"
          method="POST"
          data-netlify="true"
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="form-name" value="contact" />

          <div>
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" required />
          </div>

          <div>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required />
          </div>

          <div>
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} required />
          </div>

          <button type="submit">Send</button>
        </form>
      )}
    </main>
  )
}
