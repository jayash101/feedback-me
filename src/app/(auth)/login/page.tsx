"use client";

import AuthHome from "@/components/AuthHome";
import FormContainer from "@/components/form/FormContainer";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { signinSchema } from "@/schemas/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod/v4";
import { toast } from "sonner";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LOGIN_DATA } from "@/utils/constants/form";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

const LoginPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();

  // zod implementation
  const form = useForm<z.infer<typeof signinSchema>>({
    resolver: zodResolver(signinSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof signinSchema>) => {
    setIsSubmitting(true);

    const result = await signIn("credentials", {
      redirect: false,
      email: data.email,
      password: data.password,
    });

    console.log(result);

    if (result?.error) {
      toast.error("Login failed", {
        description: "Incorrect username or password",
      });
    }

    if (result?.url) {
      router.replace("/dashboard");

      toast.success("Success", {
        description: "Login successfully",
      });
    }

    setIsSubmitting(false);
  };

  return (
    <section className="min-h-screen flex items-center justify-between bg-white dark:bg-slate-900 dark:text-white pr-40">
      <AuthHome />

      <FormContainer
        title="Login to share your secret message"
        subtitle="Login to start your secret journey"
      >
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-8"
          >
            {LOGIN_DATA &&
              LOGIN_DATA.length > 0 &&
              LOGIN_DATA.map((data) => (
                <FormField
                  key={data.id}
                  name={data.id as "email" | "password"}
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{data.label}</FormLabel>

                      <FormControl>
                        <Input
                          type={data.id === "password" ? "password" : "text"}
                          placeholder={`Enter ${data.id}...`}
                          {...field}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}

            <Button
              type="submit"
              variant={"default"}
              className="cursor-pointer"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  Please wait <Loader2 className="ml-1 h-4 w-4 animate-spin" />
                </>
              ) : (
                "Log In"
              )}
            </Button>

            <section>
              Not a member?{" "}
              <Link
                href="/register"
                className="text-slate-800 dark:text-white font-medium hover:underline"
              >
                Register
              </Link>
            </section>
          </form>
        </Form>
      </FormContainer>
    </section>
  );
};

export default LoginPage;
