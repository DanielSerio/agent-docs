import { z } from 'zod';

export const agentConfigSchema = z.object({
  name: z.string(),
  role: z.string()
});

export const projectSchema = z.object({
  name: z.object({
    url: z.string(),
    verbose: z.string()
  }),
  version: z.string(),
  description: z.object({
    summary: z.string(),
    verbose: z.string()
  }),
  'agent-config': z.array(agentConfigSchema).optional()
});

export const configSchema = z.object({
  project: projectSchema
});

export type AgentConfig = z.infer<typeof agentConfigSchema>;
export type ProjectConfig = z.infer<typeof projectSchema>;
export type Config = z.infer<typeof configSchema>;
