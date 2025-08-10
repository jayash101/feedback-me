"use client";

import { verifySchema } from "@/schemas/verify.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import React, { use } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod/v4";
import axios, { AxiosError } from "axios";
import { ApiResponse } from "@/types/ApiResponse";
import FormContainer from "@/components/form/FormContainer";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Button } from "@/components/ui/button";

const VerifyPage = ({ params }: { params: Promise<{ username: string }> }) => {
  const { username } = use(params);

  const router = useRouter();

  //   zod implementation
  const form = useForm<z.infer<typeof verifySchema>>({
    resolver: zodResolver(verifySchema),
  });

  const onSubmit = async (data: z.infer<typeof verifySchema>) => {
    try {
      const response = await axios.post<ApiResponse>(`/api/verify-code`, {
        username,
        code: data.verifyCode,
      });

      toast.success("Success", {
        description: response.data.message,
      });

      router.replace("/login");
    } catch (error) {
      console.error("Error verifying code: ", error);

      const axiosError = error as AxiosError<ApiResponse>;
      const errorMessage =
        axiosError.response?.data.message ?? "Error verifying code";

      toast.error("Error", {
        description: errorMessage,
      });
    }
  };

  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-white dark:bg-slate-900 dark:text-white">
      <FormContainer
        title="Verify Code"
        subtitle="Enter the verification code sent to your email"
      >
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-8"
          >
            <FormField
              name="verifyCode"
              control={form.control}
              render={({ field }) => (
                <FormItem className="flex flex-col items-center gap-4">
                  <FormLabel>Verification code</FormLabel>

                  <FormControl>
                    <InputOTP
                      maxLength={6}
                      pattern={REGEXP_ONLY_DIGITS}
                      {...field}
                    >
                      <InputOTPGroup>
                        <InputOTPSlot
                          index={0}
                          className="p-6 border-slate-700"
                        />
                        <InputOTPSlot
                          index={1}
                          className="p-6 border-slate-700"
                        />
                        <InputOTPSlot
                          index={2}
                          className="p-6 border-slate-700"
                        />
                        <InputOTPSlot
                          index={3}
                          className="p-6 border-slate-700"
                        />
                        <InputOTPSlot
                          index={4}
                          className="p-6 border-slate-700"
                        />
                        <InputOTPSlot
                          index={5}
                          className="p-6 border-slate-700"
                        />
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            ></FormField>

            <Button
              type="submit"
              variant={"default"}
              className="cursor-pointer"
            >
              Submit
            </Button>
          </form>
        </Form>
      </FormContainer>
    </section>
  );
};

export default VerifyPage;
