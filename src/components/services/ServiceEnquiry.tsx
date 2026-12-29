"use client";

import { useState } from "react";
import { ArrowUpRight, Loader2 } from "lucide-react";

export default function ServiceEnquiryForm() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setLoading(true);

    try {
      // TODO:
      // Connect this to your Mentoroid enquiry API.
      await new Promise((resolve) => setTimeout(resolve, 800));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-12 grid gap-6"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Name"
          name="name"
          placeholder="Your name"
          required
        />

        <Field
          label="Email"
          name="email"
          type="email"
          placeholder="you@company.com"
          required
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Company"
          name="company"
          placeholder="Company name"
        />

        <Field
          label="Phone"
          name="phone"
          placeholder="+91"
        />
      </div>

      <div>
        <label className="mb-2 block text-[10px] font-medium uppercase tracking-[0.18em] text-black/40">
          What can we help with?
        </label>

        <select
          name="service"
          className="w-full border-b border-black/15 bg-transparent px-0 py-4 text-sm outline-none transition-colors focus:border-[#0d4fd8]"
          defaultValue=""
        >
          <option value="" disabled>
            Select a service
          </option>

          <option value="ai-development">
            AI Development
          </option>

          <option value="ai-automation">
            AI Automation
          </option>

          <option value="chatbots">
            Custom Chatbots
          </option>

          <option value="machine-learning">
            Machine Learning
          </option>

          <option value="ai-saas">
            AI SaaS Development
          </option>

          <option value="web-development">
            Web & Software Development
          </option>
        </select>
      </div>

      <div>
        <label className="mb-2 block text-[10px] font-medium uppercase tracking-[0.18em] text-black/40">
          Tell us about your project
        </label>

        <textarea
          name="message"
          rows={5}
          placeholder="A few details about your idea, challenge or project..."
          className="w-full resize-none border-b border-black/15 bg-transparent px-0 py-4 text-sm leading-7 outline-none transition-colors placeholder:text-black/25 focus:border-[#0d4fd8]"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-3 inline-flex w-fit items-center gap-3 rounded-full bg-[#0d4fd8] px-7 py-4 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 size={17} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Start a conversation
            <ArrowUpRight size={17} />
          </>
        )}
      </button>
    </form>
  );
}

type FieldProps = {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  required?: boolean;
};

function Field({
  label,
  name,
  placeholder,
  type = "text",
  required = false,
}: FieldProps) {
  return (
    <div>
      <label className="mb-2 block text-[10px] font-medium uppercase tracking-[0.18em] text-black/40">
        {label}
      </label>

      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full border-b border-black/15 bg-transparent px-0 py-4 text-sm outline-none transition-colors placeholder:text-black/25 focus:border-[#0d4fd8]"
      />
    </div>
  );
}