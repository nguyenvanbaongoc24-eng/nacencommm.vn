import defaultRouting from "../../../data/config/lead-routing.example.json" with { type: "json" };

const BRANCHES = new Set(["ha_noi", "ho_chi_minh"]);

function normalizeBranch(city, requestedBranch) {
  if (BRANCHES.has(requestedBranch)) return requestedBranch;
  const cityName = (city ?? "").toLocaleLowerCase("vi-VN");
  return cityName.includes("hồ chí minh") || cityName.includes("ho chi minh") || cityName.includes("tp.hcm")
    ? "ho_chi_minh"
    : "ha_noi";
}

export async function loadLeadRouting() {
  // Routing is a reviewed, versioned configuration. Runtime file paths are not
  // accepted: they make deployment tracing broad and bypass code review.
  return defaultRouting;
}

export async function routeLead(lead, loadConfig = loadLeadRouting) {
  const config = await loadConfig();
  const branch = normalizeBranch(lead.city, lead.branch);
  const productSlug = lead.productInterests[0];
  const route = config.routes?.find((item) => item.productSlug === productSlug && item.branch === branch);
  const selected = route ?? config.fallback;
  if (!selected?.assigneeKey || !selected?.assigneeName) throw new Error("Lead routing configuration is invalid.");
  return { branch, assigneeKey: selected.assigneeKey, assigneeName: selected.assigneeName };
}
