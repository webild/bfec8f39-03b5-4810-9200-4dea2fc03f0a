"use client";

import SimpleHero from '@/components/sections/layouts/hero/SimpleHero';
import MinimalAbout from '@/components/sections/layouts/about/MinimalAbout';
import BentoFAQ from '@/components/sections/layouts/faq/BentoFAQ';
import RegularFAQ from '@/components/sections/layouts/faq/RegularFAQ';
import SimpleFloatingNavbar from '@/components/navigation/SimpleFloatingNavbar';
import SimpleFooter from '@/components/sections/layouts/footer/SimpleFooter';
import Image from 'next/image';

const navItems = [
  { id: 'hero', name: 'Hero' },
  { id: 'about', name: 'About' },
  { id: 'features', name: 'Features' },
  { id: 'testimonials', name: 'Testimonials' },
  { id: 'faq', name: 'FAQ' },
  { id: 'contact', name: 'Contact' },
  { id: 'terms-privacy', name: 'Terms & Privacy' }
];

export default function Page() {
  return (
    <>
      <SimpleFloatingNavbar
        navItems={navItems}
        logoSrc="/images/logo.svg"
        logoWidth={100}
        logoHeight={40}
        buttonText="Get Started"
        onButtonClick={() => console.log('Button clicked!')}
        className="fixed top-0 left-0 w-full z-10"
      />

      <section id="hero" className="bg-gradient-to-b from-white to-[#F2F6FF] py-10">
        <SimpleHero
          title="Welcome to Your Brand"
          description="Experience the best service with us!"
          primaryButtonText="Get Started"
          secondaryButtonText="Learn More"
        />
      </section>

      <section id="about" className="bg-white py-10">
        <MinimalAbout
          description="We are committed to providing exceptional services to our customers, ensuring the best experience."
        />
      </section>

      <section id="features" className="bg-white py-10">
        <h2 className="text-2xl font-semibold">Our Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          <div className="feature-item">
            <Image src="/images/placeholder1.avif" alt="Feature Icon" width={100} height={100} />
            <h3 className="text-lg font-medium">Feature 1</h3>
            <p>Short description of Feature 1.</p>
          </div>
          <div className="feature-item">
            <Image src="/images/placeholder2.avif" alt="Feature Icon" width={100} height={100} />
            <h3 className="text-lg font-medium">Feature 2</h3>
            <p>Short description of Feature 2.</p>
          </div>
          <div className="feature-item">
            <Image src="/images/placeholder3.avif" alt="Feature Icon" width={100} height={100} />
            <h3 className="text-lg font-medium">Feature 3</h3>
            <p>Short description of Feature 3.</p>
          </div>
          <div className="feature-item">
            <Image src="/images/placeholder4.avif" alt="Feature Icon" width={100} height={100} />
            <h3 className="text-lg font-medium">Feature 4</h3>
            <p>Short description of Feature 4.</p>
          </div>
        </div>
      </section>

      <section id="testimonials" className="bg-[#FBFBFD] py-10">
        <h2 className="text-2xl font-semibold">Testimonials</h2>
        <div className="mt-6">
          <blockquote className="quote">
            <p>&ldquo;Amazing service! Highly recommend them.&rdquo;</p>
            <footer className="mt-2">— John Doe, CEO</footer>
          </blockquote>
          <blockquote className="quote">
            <p>&ldquo;A wonderful experience from start to finish.&rdquo;</p>
            <footer className="mt-2">— Jane Here, Manager</footer>
          </blockquote>
        </div>
      </section>

      <section id="faq" className="bg-white py-10">
        <BentoFAQ
          items={[
            { title: 'What is your service?', content: 'We provide top-notch services tailored to your needs.' },
            { title: 'How can I contact you?', content: 'You can reach us through the contact form or email.' },
            { title: 'What are your terms?', content: 'We have standard terms and conditions documented on our site.' }
          ]}
        />
      </section>

      <section id="contact" className="bg-[#F7FAFF] py-10">
        <h2 className="text-2xl font-semibold">Contact Us</h2>
        <form className="flex flex-col mt-4">
          <input type="text" placeholder="Name" className="mb-4 p-2 border border-gray-300 rounded" required/>
          <input type="email" placeholder="Email" className="mb-4 p-2 border border-gray-300 rounded" required/>
          <textarea placeholder="Message" className="mb-4 p-2 border border-gray-300 rounded" required></textarea>
          <button type="submit" className="bg-blue-600 text-white rounded p-2">Send Message</button>
        </form>
      </section>

      <section id="terms-privacy" className="bg-white py-10">
        <SimpleFooter
          columns={[
            { title: 'Terms of Service', items: [{ label: 'View Terms', onClick: () => console.log('View Terms clicked') }] },
            { title: 'Privacy Policy', items: [{ label: 'View Policy', onClick: () => console.log('View Policy clicked') }] }
          ]}
          copyrightText="© 2023 Your Brand. All rights reserved."
          onPrivacyClick={() => console.log('Privacy clicked')}
        />
      </section>
    </>
  );
}
