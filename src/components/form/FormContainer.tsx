import React from "react";

const FormContainer = ({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) => {
  return (
    <section className="w-full max-w-lg p-8 py-12 space-y-8 bg-gradient-to-br from-slate-300 to-gray-400 dark:bg-cyan-900 rounded-lg shadow-md">
      <section className="text-center">
        <h1 className="text-4xl font-bold lg:text-5xl mb-6">{title}</h1>

        <p className="mb-4">{subtitle}</p>
      </section>

      {children}
    </section>
  );
};

export default FormContainer;
