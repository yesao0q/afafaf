import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Welcome to your TanStack Start app</h1>
      <p>Edit src/routes/index.tsx to get started.</p>
    </div>
  );
}
