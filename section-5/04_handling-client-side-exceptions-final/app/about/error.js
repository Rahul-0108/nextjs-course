"use client";

export default function Error({ error, reset }) {
  console.dir(error);

  return (
    <div>
      <p>Something went wrong in client side</p>
      <button
        onClick={() => {
          // do not refeetch rsc but rerender in frontend
          reset();
        }}
      >
        Try Again
      </button>
    </div>
  );
}
