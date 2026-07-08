import type { NextConfig } from "next";
import { withWorkflow } from "workflow/next";
import { withBotId } from "botid/next/config";

const nextConfig: NextConfig = {};

export default withWorkflow(withBotId(nextConfig));
