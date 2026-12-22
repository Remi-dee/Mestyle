"use client";
import React, { useState } from "react";

import Button from "../components/ui/button/Button";
import NavBar from "../components/landingPage/NavBar/NavBar";

const SUPPORT_EMAIL = "support@mestyle.ng";

function Page() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = `${form.firstName} ${form.lastName}`.trim();
    const subject = form.subject || "Message from Mestyle contact form";
    const body = [
      `Name: ${name}`,
      form.email && `Email: ${form.email}`,
      form.phone && `Phone: ${form.phone}`,
      "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n");
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="font-lexend">
      <NavBar />
      <section className="md:p-24 p-8">
        <div className="mb-8 w-full lg:w-4/6 mx-auto text-center text-white space-y-3">
          <h1 className="text-xl lg:text-6xl">Have Questions or Feedback?</h1>
          <p className="text-xs lg:text-xl">
            We&apos;re here to help! If you have any questions, feedback, or
            inquiries, feel free to reach out to us. We value your input and are
            committed to providing the best experience for our users.
          </p>
          <p className="text-xs lg:text-base text-white/70">
            Prefer email? Reach us anytime at{" "}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-burgundy-400 hover:underline"
            >
              {SUPPORT_EMAIL}
            </a>
          </p>
        </div>

        <div className="w-full md:w-10/12 lg:w-9/12 mx-auto p-12 bg-white">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="md:grid md:grid-cols-2 md:gap-10 mb:mb-8 gap-4 ">
              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="First Name"
                required
                className="col-span-1 w-full"
              />
              <input
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                className="col-span-1 w-full"
              />
            </div>
            <div className="md:grid grid-cols-2 md:gap-10 mb-8 gap-4 ">
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                required
                className="w-full"
              />
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full"
              />
            </div>
            <div className="w-[48.5%] mx-auto">
              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Subject"
                className="w-full"
              />
            </div>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Message"
              required
              className="w-full"
            />

            <div className="mx-auto w-fit">
              <Button type="submit" variant="secondary">
                Send
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Page;
