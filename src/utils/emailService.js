import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID.replace(/\s/g, ''); // Remove spaces if any
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

/**
 * Sends a booking confirmation email to the user.
 * @param {Object} bookingDetails - Details of the booking
 * @param {string} bookingDetails.user_name - Name of the user
 * @param {string} bookingDetails.user_email - Email of the user
 * @param {string} bookingDetails.booking_type - Type of booking (Hotel, Flight, etc.)
 * @param {string} bookingDetails.booking_details - Name of hotel/flight/train
 * @param {string} bookingDetails.price - Amount paid
 * @param {string} bookingDetails.date - Date of booking
 */
export const sendBookingConfirmation = async (bookingDetails) => {
  try {
    const templateParams = {
      to_name: bookingDetails.user_name,
      to_email: bookingDetails.user_email,
      booking_type: bookingDetails.booking_type,
      booking_details: bookingDetails.booking_details,
      price: bookingDetails.price,
      booking_date: bookingDetails.date,
      reply_to: 'support@quickstay.com',
    };

    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      templateParams,
      PUBLIC_KEY
    );

    console.log('Email sent successfully:', response.status, response.text);
    return true;
  } catch (error) {
    console.error('Failed to send email:', error);
    return false;
  }
};
