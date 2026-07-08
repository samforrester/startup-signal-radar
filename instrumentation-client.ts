import { initBotId } from "botid/client/core";

// BotID protects the expensive generation endpoints from automated abuse.
initBotId({
  protect: [
    { path: "/api/motion/generate", method: "POST" },
    { path: "/api/import/enrich", method: "POST" },
  ],
});
