import { useState } from "react";

import Container from "../../../components/layout/Container";
import Section from "../../../components/layout/Section";

import WorkspaceHeader from "../../workspace/components/WorkspaceHeader";
import ShortcutGrid from "../../workspace/components/ShortcutGrid";
import MoreAppsButton from "../../workspace/components/MoreAppsButton";
import MoreAppsPanel from "../../workspace/components/MoreAppsPanel";

// Displays the complete Workspace section.
function WorkspaceScene() {
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const handleMoreApps = () => {
    setIsPanelOpen(true);
  };

  const handleClosePanel = () => {
    setIsPanelOpen(false);
  };

  return (
    <Section>
      <Container>
        <WorkspaceHeader />

        <ShortcutGrid />

        <MoreAppsButton onClick={handleMoreApps} />

        <MoreAppsPanel
          isOpen={isPanelOpen}
          onClose={handleClosePanel}
        />
      </Container>
    </Section>
  );
}

export default WorkspaceScene;