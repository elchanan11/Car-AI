import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckForm } from "@/components/check-form/check-form";
import { packageIds } from "@/lib/check-request/schema";
import { checkRequestService } from "@/lib/check-request/service";

export const metadata: Metadata = { title: "בקשת בדיקה" };

async function FormWithPackage({
  searchParams,
}: Pick<PageProps<"/check">, "searchParams">) {
  const { package: requested } = await searchParams;
  const defaultPackage = packageIds.find((id) => id === requested) ?? "single";
  return <CheckForm defaultPackage={defaultPackage} isLive={checkRequestService.isLive} />;
}

export default function CheckPage({ searchParams }: PageProps<"/check">) {
  return (
    <main id="main" className="mx-auto w-full max-w-2xl px-4 py-10 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-extrabold sm:text-4xl">בדקו לי רכב</h1>
      <p className="mt-3 mb-10 text-lg text-muted-foreground">
        שלחו את המודעה וספרו לנו מה חשוב לכם.
      </p>
      <Suspense fallback={<p className="min-h-svh">טוענים את הטופס…</p>}>
        <FormWithPackage searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
