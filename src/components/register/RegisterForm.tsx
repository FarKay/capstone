"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import Image from "next/image";

import SuccessModal from "@/components/layout/successModal";
import FormInput from "./FormInput";
import FormSelect from "./FormSelect";
import TermsCheckbox from "./TermsCheckbox";

export default function RegisterForm() {
  const [open, setOpen] = useState(false);

  const form = useForm({
    defaultValues: {
      teamName: "",
      phone: "",
      email: "",
      projectTopic: "",
      category: "",
      groupSize: "",
      terms: false,
    },

    onSubmit: async ({ value }) => {
      console.log(value);

      await new Promise((resolve) => setTimeout(resolve, 1000));

      setOpen(true);

      form.reset();
    },
  });

  return (
    <div className="max-w-[740px] w-full rounded-[12px] bg-[#FFFFFF08] sm:shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] sm:py-[65px] sm:px-[91px] py-[50px] px-[66px]">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <h2 className="font-semibold text-[18px] sm:text-[32px] text-[#D434FE] font-clash">
          Register
        </h2>

        <div className="flex justify-center mt-6">
          <Image
            src="/register.png"
            alt="register"
            width={717}
            height={717}
            className="block sm:hidden w-[195px] h-auto"
          />
        </div>

        <p className="sm:mt-[46px] mt-[23px] text-xs sm:text-sm">
          Be part of this movement!
        </p>

        <p className="mt-[19px] text-[20px] sm:text-[24px]">
          CREATE YOUR ACCOUNT
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px] sm:gap-8 mt-[33px]">
          <form.Field name="teamName">
            {(field) => (
              <FormInput
                label="Team's Name"
                placeholder="Enter the name of your group"
                value={field.state.value}
                onChange={field.handleChange}
                error={field.state.meta.errors[0]}
              />
            )}
          </form.Field>

          <form.Field name="phone">
            {(field) => (
              <FormInput
                label="Phone"
                placeholder="Enter your phone number"
                value={field.state.value}
                onChange={field.handleChange}
                error={field.state.meta.errors[0]}
              />
            )}
          </form.Field>

          <form.Field name="email">
            {(field) => (
              <FormInput
                label="Email"
                type="email"
                placeholder="Enter your email address"
                value={field.state.value}
                onChange={field.handleChange}
                error={field.state.meta.errors[0]}
              />
            )}
          </form.Field>

          <form.Field name="projectTopic">
            {(field) => (
              <FormInput
                label="Project Topic"
                placeholder="What is your project topic"
                value={field.state.value}
                onChange={field.handleChange}
                error={field.state.meta.errors[0]}
              />
            )}
          </form.Field>
        </div>

        <div className="grid grid-cols-[1fr_87px] sm:grid-cols-[263px_270px] w-full sm:gap-[30px] gap-11 mt-8">
          <form.Field name="category">
            {(field) => (
              <FormSelect
                label="Category"
                placeholder="Select your category"
                value={field.state.value}
                onChange={field.handleChange}
                error={field.state.meta.errors[0]}
                options={[
                  {
                    label: "Frontend",
                    value: "frontend",
                  },
                  {
                    label: "Backend",
                    value: "backend",
                  },
                  {
                    label: "Design",
                    value: "design",
                  },
                ]}
              />
            )}
          </form.Field>

          <form.Field name="groupSize">
            {(field) => (
              <FormSelect
                label="Group size"
                placeholder="Select"
                value={field.state.value}
                onChange={field.handleChange}
                error={field.state.meta.errors[0]}
                options={[
                  {
                    label: "1 - 2",
                    value: "1-2",
                  },
                  {
                    label: "3 - 5",
                    value: "3-5",
                  },
                  {
                    label: "6 - 10",
                    value: "6-10",
                  },
                ]}
              />
            )}
          </form.Field>
        </div>

        <form.Field name="terms">
          {(field) => (
            <TermsCheckbox
              checked={field.state.value}
              onChange={field.handleChange}
              error={field.state.meta.errors[0]}
            />
          )}
        </form.Field>

        <button
          type="submit"
          className="cursor-pointer mt-[22px] w-full h-[53px] rounded text-white bg-gradient-to-r from-[#FE34B9] to-[#903AFF]"
        >
          Register Now
        </button>

        <SuccessModal isOpen={open} onClose={() => setOpen(false)} />
      </form>
    </div>
  );
}
