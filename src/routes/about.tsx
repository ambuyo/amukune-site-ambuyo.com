import { createFileRoute } from '@tanstack/react-router'
import { SEO } from '@/components/SEO'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  return (
    <main>
      <SEO title="About — Victor Ambuyo" description="Brand & Growth Lead and Founder of Madavi Agency, based in Nairobi, Kenya." url="https://ambuyo.com/about" />
      <section>
        <h1>Victor Ambuyo</h1>
        <p>Brand &amp; Growth Lead · Founder, Madavi Agency</p>
        <p>Nairobi, Kenya · <a href="mailto:hi@ambuyo.com">hi@ambuyo.com</a> · <a href="https://linkedin.com/in/ambuyo" target="_blank" rel="noopener noreferrer">linkedin.com/in/ambuyo</a></p>
      </section>

      <section>
        <h2>Experience</h2>

        <article>
          <h3>Madavi Agency — Founder &amp; Growth Lead</h3>
          <p>2018–2025</p>
          <p>Digital performance marketing agency. 30+ clients across fintech, logistics, and ecommerce.</p>
        </article>

        <article>
          <h3>Healthtech Hub Africa — Brand Communications Lead</h3>
          <p>2023–2025 · Kigali</p>
          <p>Onboarded 70+ health startups. Events for 4,000+ attendees.</p>
        </article>

        <article>
          <h3>MMS Advocates — Growth Marketing Lead</h3>
          <p>2019–2023</p>
          <p>Scaled organic traffic to 10,000 MoM.</p>
        </article>

        <article>
          <h3>Lifesten Health — Partner, Product &amp; Marketing</h3>
          <p>2021–2022</p>
          <p>$30k in grant funding secured. 14 local partners onboarded.</p>
        </article>

        <article>
          <h3>Aspira Kenya — Web Developer / SEO</h3>
          <p>2019</p>
        </article>
      </section>

      <section>
        <h2>Education</h2>
        <ul>
          <li>BSc Software Engineering — Multimedia University</li>
          <li>PCM — American Marketing Association</li>
          <li>Diploma, Digital Marketing — Digital Marketing Institute</li>
        </ul>
      </section>

      <section>
        <h2>Skills</h2>
        <p>Growth marketing · SEO/SEM · Content strategy · Brand communications · HubSpot · SEMrush · Google Analytics</p>
      </section>
    </main>
  )
}
