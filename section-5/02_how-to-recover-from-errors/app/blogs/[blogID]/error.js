"use client";

import { useRouter } from "next/navigation";
import { startTransition } from "react";

export default function Error({ error, reset }) {
  const router = useRouter();
  return (
    <div>
      <p>Something went wrong</p>
      <button
        onClick={() => {
          // on click on button, backend call will be made to refetch rsc data every time
          // and reset the page
          // here the page is dynamic
          startTransition(() => {
            router.refresh();
            reset();
          });
        }}
      >
        Try Again
      </button>
    </div>
  );
}
