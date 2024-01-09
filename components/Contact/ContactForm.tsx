'use client'

import { useState, FormEvent, ChangeEvent } from "react";

interface FormData {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const ContactForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    topic: "",
    message: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      topic: "",
      message: "",
    });
  };

  return (
    <div className="lg:flex-grow">
      <div className="w-[285px] h-[435px] lg:w-[535px] lg:h-[434px] rounded-[10px] bg-[#2F3B97] shadow-md">
        <form onSubmit={handleSubmit}>
          <div className="px-9 py-14">
            <div className="grid gap-6 mb-6 md:grid-cols-2">
              <div>
                <input
                  type="text"
                  id="first_name_and_last_name"
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
                  placeholder="FIRST AND LAST NAME"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div>
                <input
                  type="email"
                  id="email"
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
                  placeholder="EMAIL ADDRESS"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="col-span-2">
                <input
                  type="text"
                  id="contact_topic"
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
                  placeholder="CONTACT TOPIC"
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div>
              <textarea
                id="message"
                rows={4}
                className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 "
                placeholder="MESSAGE"
                name="message"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            <div className="flex justify-end mt-9">
              <button
                type="submit"
                className="text-white bg-[#F5C548] hover:bg-[#F5C548]/90 active:bg-[#F5C548] focus:outline-none focus:ring focus:ring-white font-medium rounded-full text-sm w-full sm:w-auto px-5 py-2.5 text-center"
              >
                SEND A MESSAGE
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;