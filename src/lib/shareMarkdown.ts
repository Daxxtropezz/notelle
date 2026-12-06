import type { SharedCredentials } from "@/types/share";
import { formatDate } from "./defaults";

export function shareToMarkdown(data: SharedCredentials): string {
  const quick = data.quickUrl ? `- **Quick-open link (great for QR):** ${data.quickUrl}\n` : "";
  return `# Notelle* • ${data.title.replace(/[\r\n#]/g, " ")}\n\nA little note, just for you. 🌷\n\n## Open the note\n\n- **Protected link:** ${data.url}\n${quick}- **Password:** \`${data.password}\`\n- **Access salt:** \`${data.accessSalt}\`\n- **Expires (Philippine Time):** ${formatDate(data.expiresAt)}\n\n## How to open\n\n1. Open the protected link.\n2. Enter the password and access salt.\n3. Or scan the QR / quick-open link if the sender shared it.\n4. Enjoy the ASCII picture and typed message.\n\n> **Keep this file private.** It contains everything needed to unlock the note until expiry. The file is not encrypted.\n`;
}
