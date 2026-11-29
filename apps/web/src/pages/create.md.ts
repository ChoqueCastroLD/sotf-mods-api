/**
 * `GET /create.md`: the mod making guide as plain Markdown, for AI assistants and people who want
 * the raw text. Linked from `/create`, its AI prompt and `llms.txt`.
 */
import type { APIRoute } from 'astro';
import { createMarkdown } from '../content/create/index.ts';
import { loadEnv } from '../lib/env.ts';
import { CONTENT_TYPES, machineResponse } from '../lib/seo/respond.ts';

export const prerender = false;

export const GET: APIRoute = (context) =>
  machineResponse(context, createMarkdown(loadEnv().siteUrl), {
    contentType: CONTENT_TYPES.markdown,
    headers: { 'access-control-allow-origin': '*' },
  });
