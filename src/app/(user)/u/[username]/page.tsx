"use client";

import React, { useEffect, useState } from "react";

import { Textarea } from "@/components/ui/textarea";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";
import axios, { AxiosError } from "axios";
import { z } from "zod/v4";
import { useForm } from "react-hook-form";
import { messageSchema } from "@/schemas/message.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ApiResponse } from "@/types/ApiResponse";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import Link from "next/link";

const MessagePage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);

  const { data: session } = useSession();

  const { username } = useParams<{ username: string }>();

  const form = useForm<z.infer<typeof messageSchema>>({
    resolver: zodResolver(messageSchema),
    defaultValues: {
      content: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof messageSchema>) => {
    setIsLoading(true);

    try {
      if (!session || !session.user) {
        form.reset();

        toast.error("Unauthorized", {
          description: "You must login first!",
        });

        return;
      }

      const response = await axios.post<ApiResponse>("/api/send-messages", {
        content: data.content,
        username,
      });

      toast.success("Success", {
        description: response.data.message,
      });

      setIsSubmitSuccessful(true);
    } catch (error) {
      console.error("Error registering user:", error);

      const axiosError = error as AxiosError<ApiResponse>;
      const errorMessage =
        axiosError.response?.data.message ?? "Error registering user";

      toast.error("Error", {
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isSubmitSuccessful) {
      form.reset();
    }
  }, [isSubmitSuccessful, form]);

  // if (!session || !session.user) return;

  return (
    <section className="flex flex-col pt-16 gap-16 justify-center items-center">
      <h1 className="text-5xl font-bold">Public Profile Link</h1>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-4 w-1/2 md:max-w-auto"
        >
          <FormField
            name="content"
            control={form.control}
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  {" "}
                  Send Anonymous Message to
                  <strong className="text-cyan-700">@{username}</strong>
                </FormLabel>

                <FormControl>
                  <Textarea
                    placeholder="Type your message here."
                    {...field}
                    className="border-2 border-slate-800"
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            variant="default"
            type="submit"
            className="cursor-pointer"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                Submitting <Loader2 className="w-4 h-4 animate-spin" />
              </>
            ) : (
              "Send Message"
            )}
          </Button>
        </form>
      </Form>

      {!session || !session.user ? null : (
        <Link
          href={"/dashboard"}
          className="font-medium hover:underline hover:underline-offset-2"
        >
          Back to Dashboard
        </Link>
      )}
    </section>
  );
};

export default MessagePage;
