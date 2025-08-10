"use client";

import React from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import Autoplay from "embla-carousel-autoplay";

import messages from "@/utils/constants/messages.json";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

const HomePage = () => {
  const router = useRouter();

  const { data: session } = useSession();

  console.log(session, "sss")

  return (
    <section className="flex flex-col items-center justify-center gap-20 px-4 md:px-24 py-12">
      <section className="capitalize flex flex-col gap-8">
        <h1 className="font-extrabold text-6xl">
          Dive into anonymous conversation
        </h1>

        <p className="text-xl">
          Share your secrets with{" "}
          <span className="font-medium">FeedbackMe</span> without revealing
          yourself
        </p>

        {session ? (
          <Button
            className="uppercase w-fit -mt-4 cursor-pointer"
            onClick={() => router.replace("/dashboard")}
          >
            Try now
          </Button>
        ) : null}
      </section>

      <Carousel
        opts={{
          align: "start",
        }}
        plugins={[
          Autoplay({
            delay: 4000,
          }),
        ]}
        className="w-full max-w-4xl px-4"
      >
        <CarouselContent className="p-4">
          {messages.map((message, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <Card className="bg-slate-900 text-white">
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <section
                      key={message.title + index.toString()}
                      className="flex flex-col gap-2"
                    >
                      <h2 className="text-3xl font-medium">{message.title}</h2>

                      <span className="mb-4 text-sm">{message.received}</span>

                      <p className="text-lg">{message.content}</p>
                    </section>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
};

export default HomePage;
