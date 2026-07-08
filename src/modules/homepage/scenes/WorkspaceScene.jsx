import Container from "../../../components/layout/Container";
import Section from "../../../components/layout/Section";

import WorkspaceHeader from "../../workspace/components/WorkspaceHeader";
import ShortcutGrid from "../../workspace/components/ShortcutGrid";

function WorkspaceScene() {
  return (
    <Section>
      <Container>
        <WorkspaceHeader />
        <ShortcutGrid />
      </Container>
    </Section>
  );
}

export default WorkspaceScene;