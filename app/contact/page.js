"use client";
import React from "react";

import Button from "../components/ui/button/Button";
import NavBar from "../components/landingPage/NavBar/NavBar";

const SUPPORT_EMAIL = "hello@mestyle.ng";

function Page() {
  return (
    <div className="font-lexend">
      <NavBar />
      <section className="md:p-24 p-8">
        <div className="w-full lg:w-4/6 mx-auto text-center text-white space-y-6">
          <h1 className="text-xl lg:text-6xl">Have Questions or Feedback?</h1>
          <p className="text-xs lg:text-xl">
            We&apos;re here to help! If you have any questions, feedback, or
            inquiries, feel free to reach out to us. We value your input and are
            committed to providing the best experience for our users.
          </p>
          <p className="text-xs lg:text-base text-white/70">
            Reach us anytime at{" "}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-burgundy-400 hover:underline"
            >
              {SUPPORT_EMAIL}
            </a>
          </p>

          <div className="mx-auto w-fit pt-2">
            <a href={`mailto:${SUPPORT_EMAIL}`}>
              <Button variant="secondary">Send us an email</Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Page;
