"use client";

import React, { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod/v4";
import { useDebounceCallback } from "usehooks-ts";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { signupSchema } from "@/schemas/signup.schema";

import axios, { AxiosError } from "axios";
import { ApiResponse } from "@/types/ApiResponse";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { SIGNUP_DATA } from "@/utils/constants/form";
import { Button } from "@/components/ui/button";

import { Loader2 } from "lucide-react";
import AuthHome from "@/components/AuthHome";
import Link from "next/link";

const RegisterPage = () => {
  // debouncing: to prevent frequent sending requests to api (less server load)
  const [username, setUsername] = useState("");
  const [usernameMessage, setUsernameMessage] = useState("");
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const debounced = useDebounceCallback(setUsername, 500);

  const router = useRouter();

  // zod implementation
  const form = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof signupSchema>) => {
    setIsSubmitting(true);

    try {
      const response = await axios.post<ApiResponse>("/api/signup", data);

      toast.success("Success", {
        description: response.data.message,
      });

      router.replace(`/verify/${username}`);
    } catch (error) {
      console.error("Error registering user:", error);

      const axiosError = error as AxiosError<ApiResponse>;
      const errorMessage =
        axiosError.response?.data.message ?? "Error registering user";

      toast.error("Error", {
        description: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const checkUsername = async () => {
      if (username) {
        setIsCheckingUsername(true);
        setUsernameMessage("");

        try {
          const response = await axios.get(
            `/api/check-unique-username?username=${username}`
          );

          setUsernameMessage(response.data.message);
        } catch (error) {
          const axiosError = error as AxiosError<ApiResponse>;
          setUsernameMessage(
            axiosError.response?.data.message ?? "Error checking username"
          );
        } finally {
          setIsCheckingUsername(false);
        }
      }
    };

    checkUsername();
  }, [username]);

  return (
    <section className="min-h-screen flex items-center justify-between bg-white dark:bg-slate-900 dark:text-white pr-40">
      <AuthHome />

      <section className="w-full max-w-lg p-8 py-12 space-y-8 bg-gradient-to-br from-slate-300 to-gray-400 dark:bg-cyan-900 rounded-lg shadow-md">
        <section className="text-center">
          <h1 className="text-4xl font-bold lg:text-5xl mb-6">
            Share your secret message with FeedbackMe
          </h1>

          <p className="mb-4">Sign up to start your secret journey</p>
        </section>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-8"
          >
            {SIGNUP_DATA &&
              SIGNUP_DATA.length > 0 &&
              SIGNUP_DATA.map((data) => (
                <FormField
                  key={data.id}
                  name={data.id as "username" | "email" | "password"}
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{data.label}</FormLabel>

                      <FormControl>
                        <Input
                          type={data.id === "password" ? "password" : "text"}
                          placeholder={`Enter ${data.id}...`}
                          {...field}
                          onChange={
                            data.id === "username"
                              ? (e) => {
                                  field.onChange(e);
                                  debounced(e.target.value);
                                }
                              : field.onChange
                          }
                        />
                      </FormControl>

                      {data.id === "username"
                        ? isCheckingUsername &&
                          username && <Loader2 className="animate-spin" />
                        : null}

                      {data.id === "username" && username && (
                        <p
                          className={`text-sm font-semibold
                            ${
                              usernameMessage === "Username is available"
                                ? "text-green-600"
                                : "text-red-500"
                            }`}
                        >
                          {usernameMessage}
                        </p>
                      )}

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
                "Submit"
              )}
            </Button>

            <section>
              Already a member?{" "}
              <Link
                href="/login"
                className="text-slate-800 dark:text-white font-medium hover:underline"
              >
                Sign in
              </Link>
            </section>
          </form>
        </Form>
      </section>
    </section>
  );
};

export default RegisterPage;
