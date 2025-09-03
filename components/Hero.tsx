
import React from 'react';
import SignUpForm from './SignUpForm';

const Hero: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-24">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="lg:w-1/2 text-center lg:text-left">
          <h1 className="text-5xl md:text-7xl font-black uppercase leading-tight tracking-wide">
            Building Tomorrow's Web, Today
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold uppercase mt-4 text-gray-300">
            Propel your brand with cutting-edge design.
          </h2>
          <p className="mt-6 text-gray-400 max-w-xl mx-auto lg:mx-0">
            We craft bespoke digital solutions that captivate your audience and drive growth. From sleek user interfaces to robust backend systems, our team is dedicated to turning your vision into a stunning reality.
          </p>
          <div className="mt-8 flex justify-center lg:justify-start gap-4">
            <a
              href="https://www.greenground.it/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-400 text-gray-900 font-bold uppercase py-3 px-8 rounded hover:bg-yellow-500 transition-colors duration-300"
            >
              Discover More
            </a>
            <a
              href="https://www.limitedliability.solutions/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-400 text-gray-900 font-bold uppercase py-3 px-8 rounded hover:bg-yellow-500 transition-colors duration-300"
            >
              Purchase Now
            </a>
          </div>
        </div>
        <div className="lg:w-2/5 w-full max-w-md">
          <SignUpForm />
        </div>
      </div>
    </div>
  );
};

export default Hero;
