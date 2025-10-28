"use client";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Transform } from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-headline text-3xl font-bold md:text-4xl">
          Welcome back, {user?.displayName || "User"}!
        </h1>
        <p className="text-muted-foreground mt-2">
          Ready to create something amazing? Start a new transformation or view your gallery.
        </p>
      </header>
      
      <section className="text-center p-12 bg-card border border-dashed rounded-lg">
        <h2 className="font-headline text-2xl font-semibold">Start Designing</h2>
        <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
            Unleash your creativity. Upload a photo of any room and let our AI show you its full potential in various styles.
        </p>
        <Button asChild size="lg" className="mt-6">
            <Link href="/transform">
                <Transform className="mr-2 h-5 w-5"/>
                Start New Transformation
            </Link>
        </Button>
      </section>

      {/* Placeholder for stats */}
      {/* 
      <section>
        <h3 className="font-headline text-2xl font-semibold">Your Stats</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-4">
            ...
        </div>
      </section>
      */}

      {/* Placeholder for recent transformations */}
      {/*
      <section>
        <h3 className="font-headline text-2xl font-semibold">Recent Transformations</h3>
        <div className="mt-4">
            ...
        </div>
      </section>
      */}
    </div>
  );
}
