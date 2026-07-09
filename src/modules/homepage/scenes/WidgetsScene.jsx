// src/modules/homepage/scenes/WidgetsScene.jsx
import Container from "../../../components/layout/Container";
import Section from "../../../components/layout/Section";
import WidgetsRow from "../../widgets/components/WidgetsRow";

function WidgetsScene() {
  return (
    <Section className="py-8">
      <Container>
        <WidgetsRow />
      </Container>
    </Section>
  );
}

export default WidgetsScene;
