// src/modules/workspace/components/utils/filterApps.js
function filterApps(apps, { query = "", category = "All" } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  return apps.filter((app) => {
    const matchesCategory = category === "All" || app.category === category;
    const matchesQuery =
      normalizedQuery === "" ||
      app.name.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });
}

export default filterApps;
