import { redirect } from "next/navigation";

/**
 * Root route. There is no shared "home" page yet, so this redirects to
 * the Mobilidade Apps catalog — the closest thing to an index this repo
 * has. /vendor-praxis stays reachable at its own URL. Replace with a real
 * portfolio index once the ERP landings should be listed too.
 */
export default function RootPage() {
  redirect("/mobilidade");
}
