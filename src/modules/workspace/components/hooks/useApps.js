// src/modules/workspace/components/hooks/useApps.js
import { useMemo, useState } from "react";
import apps from "../../../../data/apps";
import filterApps from "../utils/filterApps";

function useApps() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filteredApps = useMemo(
    () => filterApps(apps, { query, category }),
    [query, category]
  );

  return { apps: filteredApps, query, setQuery, category, setCategory };
}

export default useApps;
