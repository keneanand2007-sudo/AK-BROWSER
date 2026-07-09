// src/modules/homepage/scenes/WorkspaceScene.jsx
import { useState } from "react";
import Container from "../../../components/layout/Container";
import Section from "../../../components/layout/Section";
import WorkspaceHeader from "../../workspace/components/WorkspaceHeader";
import ShortcutGrid from "../../workspace/components/ShortcutGrid";
import MoreAppsPanel from "../../workspace/components/MoreAppsPanel";

function WorkspaceScene() {
  const [isMoreAppsOpen, setIsMoreAppsOpen] = useState(false);

  return (
    <Section className="py-12">
      <Container>
        <WorkspaceHeader onOpenMoreApps={() => setIsMoreAppsOpen(true)} />
        <ShortcutGrid />
      </Container>

      {isMoreAppsOpen && (
        <MoreAppsPanel onClose={() => setIsMoreAppsOpen(false)} />
      )}
    </Section>
  );
}

export default WorkspaceScene;
