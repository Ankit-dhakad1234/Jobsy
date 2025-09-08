import { useState } from "react";

export default function ContactUs() {
  const [messageSent, setMessageSent] = useState(false);

  const handleSendFeedback = () => {
    setMessageSent(true);
    setTimeout(() => setMessageSent(false), 3000); // Hide message after 3 seconds
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      <section className="flex flex-col md:flex-row items-center justify-center gap-10 max-md:px-4 py-12 bg-gray-50">
        {/* Image Section */}
        <div className="relative shadow-2xl shadow-indigo-600/20 rounded-2xl overflow-hidden shrink-0">
          <img
            className="max-w-md w-full object-cover rounded-2xl"
            src="https://images.unsplash.com/photo-1605902711622-cfb43c443f74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500"
            alt="Contact Us"
          />
          <div className="flex items-center gap-1 max-w-72 absolute bottom-8 left-8 bg-white p-4 rounded-xl">
            <div className="flex -space-x-4 shrink-0">
              <img
                src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=50&h=50"
                alt="avatar1"
                className="w-9 h-9 rounded-full border-[3px] border-white hover:-translate-y-1 transition z-1"
              />
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=50&h=50"
                alt="avatar2"
                className="w-9 h-9 rounded-full border-[3px] border-white hover:-translate-y-1 transition z-2"
              />
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=50&h=50"
                alt="avatar3"
                className="w-9 h-9 rounded-full border-[3px] border-white hover:-translate-y-1 transition z-3"
              />
              <div className="flex items-center justify-center text-xs text-white w-9 h-9 rounded-full border-[3px] border-white bg-indigo-600 hover:-translate-y-1 transition z-4">
                50+
              </div>
            </div>
            <p className="text-sm font-medium text-slate-800">Join our community</p>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="text-sm text-slate-600 max-w-lg">
          <h1 className="text-xl uppercase font-semibold text-slate-700">Contact Us</h1>
          <div className="w-24 h-[3px] rounded-full bg-gradient-to-r from-indigo-600 to-[#DDD9FF]"></div>
          <p className="mt-6">
            Have questions, suggestions, or feedback? Reach out to us using the form below. 
            We’d love to hear from you!
          </p>

          <div className="mt-6 flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border border-gray-300 rounded-lg px-4 py-2 outline-none"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border border-gray-300 rounded-lg px-4 py-2 outline-none"
            />
            <textarea
              placeholder="Your Message"
              className="border border-gray-300 rounded-lg px-4 py-2 outline-none h-32 resize-none"
            />
            <button
              onClick={handleSendFeedback}
              className="bg-indigo-600 text-white py-3 px-6 rounded-full hover:bg-indigo-700 transition"
            >
              Send Feedback
            </button>
          </div>

          {messageSent && (
            <div className="mt-4 text-green-600 font-medium text-center">
              ✅ Message Sent!
            </div>
          )}
        </div>
      </section>
    </>
  );
}
