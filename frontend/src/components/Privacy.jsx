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

      <section className="flex flex-col items-center justify-center gap-10 max-md:px-4 py-12 bg-gray-50">
        <div className="text-sm text-slate-600 max-w-lg w-full">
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
              className="border border-gray-300 rounded-lg px-4 py-2 outline-none w-full"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border border-gray-300 rounded-lg px-4 py-2 outline-none w-full"
            />
            <textarea
              placeholder="Your Message"
              className="border border-gray-300 rounded-lg px-4 py-2 outline-none h-32 resize-none w-full"
            />
            <button
              onClick={handleSendFeedback}
              className="bg-indigo-600 text-white py-3 px-6 rounded-full hover:bg-indigo-700 transition w-full"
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
