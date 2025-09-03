import React, { useState } from 'react';
import { submitRegistration } from '../services/supabase';
import { RegistrationData } from '../types';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const SignUpForm: React.FC = () => {
  const [formData, setFormData] = useState<RegistrationData>({
    fullName: '',
    email: '',
    phoneNumber: '',
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email || !formData.phoneNumber) {
        setStatus('error');
        setMessage('All fields are required.');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        setStatus('error');
        setMessage('Please enter a valid email address.');
        return;
    }

    const phoneRegex = /^\d+$/;
    if (!phoneRegex.test(formData.phoneNumber)) {
        setStatus('error');
        setMessage('Phone number must contain only digits.');
        return;
    }

    setStatus('loading');
    setMessage('');

    try {
        const result = await submitRegistration(formData);
        if (result.success) {
            setStatus('success');
            setMessage(result.message);
            setFormData({ fullName: '', email: '', phoneNumber: '' });
        } else {
            setStatus('error');
            setMessage(result.message);
        }
    } catch (error) {
        setStatus('error');
        setMessage(error instanceof Error ? error.message : 'An unknown error occurred.');
    }
  };

  return (
    <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-lg shadow-2xl">
      <h3 className="text-2xl font-bold text-center uppercase text-white mb-6">Sign up to find out more!</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="w-full p-4 bg-gray-200 text-gray-800 rounded-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          disabled={status === 'loading'}
          aria-label="Full Name"
        />
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-4 bg-gray-200 text-gray-800 rounded-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          disabled={status === 'loading'}
          aria-label="Email Address"
        />
        <input
          type="tel"
          name="phoneNumber"
          placeholder="Phone Number"
          value={formData.phoneNumber}
          onChange={handleChange}
          className="w-full p-4 bg-gray-200 text-gray-800 rounded-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          disabled={status === 'loading'}
          aria-label="Phone Number"
        />
        <p className="text-xs text-gray-400 text-center pt-2">
          We will never spam you, or sell your email to third parties. All fields are required.
        </p>
        <button
          type="submit"
          className="w-full bg-yellow-400 text-gray-900 font-bold uppercase py-4 rounded-md hover:bg-yellow-500 transition-colors duration-300 disabled:bg-gray-500"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Registering...' : 'Register Now'}
        </button>
      </form>
      {message && (
        <p role="alert" className={`mt-4 text-center text-sm ${status === 'success' ? 'text-green-400' : 'text-red-400'}`}>
            {message}
        </p>
      )}
    </div>
  );
};

export default SignUpForm;