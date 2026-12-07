import { Mastra } from "@mastra/core";

export const mastra = new Mastra({
  server: { port: Number(process.env["MASTRA_PORT"] || 4105) },
});
