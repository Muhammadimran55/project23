import Image from 'next/image'
import React from 'react'

export default function Home() {
  return (
    <main className="bg-white text-gray-900">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-7xl w-full grid md:grid-cols-2 gap-16 py-24 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-5xl font-bold mb-6 tracking-tight leading-tight">
              Build better websites. Faster.
            </h1>
            <p className="text-gray-600 text-lg mb-8">
              We craft high-performance, scalable, and modern web applications using the latest technologies.
            </p>
            <a
              href="/contact"
              className="inline-block px-6 py-3 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition"
            >
              Let’s Get Started →
            </a>
          </div>

          {/* Right Image */}
          <div className="relative w-full h-64 md:h-96">
            <Image
              src="/web.jpg"
              alt="Professional UI"
              layout="fill"
              objectFit="cover"
              className="rounded-xl shadow-md"
              priority
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">Why Choose Us?</h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: '⚡ Blazing Performance',
                text: 'Optimized with Next.js & SSR for ultra-fast load times and top SEO.',
              },
              {
                title: '🎨 Polished Design',
                text: 'Minimal, clean, and modern UI built with Tailwind CSS.',
              },
              {
                title: '🛠️ Scalable Code',
                text: 'Built with TypeScript and best practices so your project can grow.',
              },
            ].map((item, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg border hover:shadow transition">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-indigo-50 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">Ready to launch your next project?</h2>
        <p className="text-gray-700 text-lg mb-6">
          Get in touch and let’s build something incredible together.
        </p>
        <a
          href="/contact"
          className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
        >
          Contact Us
        </a>
      </section>
    </main>
  )
}
