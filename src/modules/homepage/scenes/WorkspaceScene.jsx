import Container from "../../../components/layout/Container";
import Section from "../../../components/layout/Section";

import WorkspaceHeader from "../../workspace/components/WorkspaceHeader";
import ShortcutGrid from "../../workspace/components/ShortcutGrid";
import MoreAppsButton from "../../workspace/components/MoreAppsButton";

// Displays the complete Workspace section.
function WorkspaceScene() {
  const handleMoreApps = () => {
    console.log("Open More Apps");
  };

  return (
    <Section>
      <Container>
        <WorkspaceHeader />

        <ShortcutGrid />

        <MoreAppsButton onClick={handleMoreApps} />
      </Container>
    </Section>
  );
}

export default WorkspaceScene;