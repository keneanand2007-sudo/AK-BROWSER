import Container from "../../../components/layout/Container";
import Section from "../../../components/layout/Section";

function ArrivalScene() {
  return (
    <Section className="min-h-screen flex items-center">
      <Container>
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
            AK Browser
          </p>

          <h1 className="mt-6 text-6xl font-bold">
            The Browser That Thinks With You
          </h1>

          <p className="mt-6 text-lg text-[var(--color-text-muted)]">
            A premium productivity workspace for the modern web.
          </p>
        </div>
      </Container>
    </Section>
  );
}

export default ArrivalScene;