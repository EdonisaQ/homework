import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError("Please fill in all fields.");
      setSuccess(false);
      return;
    }

    console.log("Form submitted:", form);

    setSuccess(true);
    setError("");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="bg-[#f1f5f9] min-h-screen py-20 px-6 flex justify-center items-start">
      
      <div className="bg-white w-full max-w-2xl p-10 rounded-2xl shadow-sm border border-gray-100">
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Contact Page
        </h1>

        <p className="text-gray-500 mb-6">
          This is a simple contact form example.
        </p>

        {success && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg">
            Message sent successfully!
          </div>
        )}

       
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
       
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message
            </label>
            <textarea
              rows="4"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Type your message here..."
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-[#0f172a] hover:bg-black text-white px-6 py-3 rounded-xl font-medium shadow-sm transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;