// Email service using EmailJS
import emailjs from '@emailjs/browser';

// EmailJS configuration
const EMAILJS_SERVICE_ID = 'service_bioinfocamp';
const EMAILJS_TEMPLATE_ID = 'template_contact_form';
const EMAILJS_PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY'; // You'll need to get this from EmailJS

// Initialize EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const sendContactEmail = async (formData: ContactFormData): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });
    
    const result = await response.json();
    
    if (!response.ok) {
      throw new Error(result.error || 'Failed to send message');
    }
    
    return {
      success: true,
      message: result.message
    };
    
  } catch (error) {
    console.error('Error sending contact form:', error);
    return {
      success: false,
      message: 'Sorry, there was an error sending your message. Please try again later.'
    };
  }
};

// Alternative: Simple mailto approach for immediate functionality
export const sendContactEmailViaMailto = (formData: ContactFormData): void => {
  const subject = encodeURIComponent(`Contact Form: ${formData.subject}`);
  const body = encodeURIComponent(
    `Name: ${formData.name}\n` +
    `Email: ${formData.email}\n` +
    `Subject: ${formData.subject}\n\n` +
    `Message:\n${formData.message}`
  );
  
  const mailtoUrl = `mailto:bioinfocamp.official@gmail.com?subject=${subject}&body=${body}`;
  window.open(mailtoUrl);
};
