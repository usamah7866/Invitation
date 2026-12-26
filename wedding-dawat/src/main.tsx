import { createRoot } from "react-dom/client";
import Invitation from "./invitation";

const root = document.getElementById("nikkah-card");
const invitation = root?.dataset.invitation;
if (root && (invitation === "barat" || invitation === "walima" || invitation === "both")) {
  createRoot(root).render(<Invitation invitation={invitation} />);
}
