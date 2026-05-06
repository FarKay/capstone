"use client";

import { useForm } from "@tanstack/react-form";
import { useState } from "react";

export default function ContactForm() {
  const [success, setSuccess] = useState(false);

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },

    onSubmit: async ({ value, formApi }) => {
      console.log(value);

      // simulate API
      await new Promise((res) => setTimeout(res, 1500));

      formApi.reset();
      setSuccess(true);
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      className="flex flex-col gap-10 w-full"
    >
      {/* NAME */}
      <form.Field
        name="name"
        validators={{
          onChange: ({ value }) => (!value ? "Name is required" : undefined),
        }}
      >
        {(field) => (
          <div>
            <input
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              placeholder="First Name"
              className="h-[47px] w-full border border-[#FFFFFF] bg-[#FFFFFF08] rounded px-[29px] py-[14px] text-base text-white leading-[100%] placeholder:text-white placeholder:text-base placeholder:leading-[100%] font-montserrat shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
            />
            {field.state.meta.errors && (
              <p className="text-red-400 text-xs">
                {field.state.meta.errors[0]}
              </p>
            )}
          </div>
        )}
      </form.Field>

      {/* EMAIL */}
      <form.Field
        name="email"
        validators={{
          onChange: ({ value }) =>
            !value.includes("@") ? "Enter valid email" : undefined,
        }}
      >
        {(field) => (
          <div>
            <input
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              placeholder="Mail"
              className="h-[47px] w-full border border-[#FFFFFF] bg-[#FFFFFF08] rounded px-[29px] py-[14px] text-base text-white leading-[100%] placeholder:text-white placeholder:text-base placeholder:leading-[100%] font-montserrat shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
            />
            {field.state.meta.errors && (
              <p className="text-red-400 text-xs">
                {field.state.meta.errors[0]}
              </p>
            )}
          </div>
        )}
      </form.Field>

      {/* MESSAGE */}
      <form.Field
        name="message"
        validators={{
          onChange: ({ value }) => (!value ? "Message is required" : undefined),
        }}
      >
        {(field) => (
          <div>
            <textarea
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              placeholder="Message"
              className="h-[119px] w-full border border-[#FFFFFF] bg-[#FFFFFF08] rounded px-[29px] py-[14px] text-base text-white leading-[100%] placeholder:text-white placeholder:text-base placeholder:leading-[100%] font-montserrat shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
            />
            {field.state.meta.errors && (
              <p className="text-red-400 text-xs">
                {field.state.meta.errors[0]}
              </p>
            )}
          </div>
        )}
      </form.Field>

      {/* BUTTON */}
      <form.Subscribe
        selector={(state) => ({
          isSubmitting: state.isSubmitting,
        })}
      >
        {(state) => (
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={state.isSubmitting}
              className="py-[17px] px-[56px] w-[172px] flex items-center justify-center rounded text-base text-white leading-[100%] bg-gradient-to-r from-[#FE34B9] to-[#903AFF] "
            >
              {state.isSubmitting ? "Sending..." : "Submit"}
            </button>
          </div>
        )}
      </form.Subscribe>

      {/* SUCCESS */}
      {/* {success && (
        <p className="text-green-400 text-sm text-center">
          Message sent successfully!
        </p>
      )} */}
    </form>
  );
}
