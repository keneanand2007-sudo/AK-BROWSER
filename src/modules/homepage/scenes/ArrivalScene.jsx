// src/modules/homepage/scenes/ArrivalScene.jsx
import Container from "../../../components/layout/Container";
import Section from "../../../components/layout/Section";

function ArrivalScene() {
  return (
    <Section className="flex min-h-screen items-center">
      <Container>
        <div className="animate-fade-in-up text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-glass)] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-text-muted)] backdrop-blur-xl">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
              style={{ animation: "pulse-dot 2s ease-in-out infinite" }}
            />
            AK Browser
          </span>

          <h1
            className="mt-6 bg-gradient-to-r from-[var(--color-text)] via-[var(--color-accent)] to-[var(--color-text)] bg-[length:200%_auto] bg-clip-text text-6xl font-bold text-transparent"
            style={{ animation: "text-shimmer 6s linear infinite" }}
          >
            The Browser That Thinks With You
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg text-[var(--color-text-muted)]">
            A premium productivity workspace for the modern web.
          </p>
        </div>
      </Container>
    </Section>
  );
}

export default ArrivalScene;
