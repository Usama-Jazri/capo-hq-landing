import React, { useState } from 'react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-6">
      <div>
        <label className="block text-green-500 font-mono mb-2">
          Enter your name:
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="form-input"
          required
          placeholder="_"
        />
      </div>
      <div>
        <label className="block text-green-500 font-mono mb-2">
          Enter your email:
        </label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="form-input"
          required
          placeholder="_"
        />
      </div>
      <div>
        <label className="block text-green-500 font-mono mb-2">
          Enter your message:
        </label>
        <textarea
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="form-input h-32"
          required
          placeholder="_"
        />
      </div>
      <button
        type="submit"
        className="w-full primary-button"
      >
        SUBMIT_REQUEST.exe
      </button>
    </form>
  );
}