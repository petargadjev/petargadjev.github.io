---
title: 'Architecture for AI Workspace'
excerpt: 'How I designed a multi-agent workspace where employees and AI agents automate mission-critical business workflows together: LangGraph and Deep Agents, MCP tools and GraphRAG over a Neo4j knowledge graph.'
publishDate: 2026-12-01T00:00:00Z
# Set to false when the article is ready. Drafts are not built or listed.
draft: true
category: Software architecture
tags:
  - agentic ai
  - langgraph
  - mcp
  - graphrag
  - architecture
author: Petar Gadzhev
---

> **Outline.** Each section below has prompts for what to write. Replace them with your text, then set `draft: false` in the front matter above.

## The problem

- What business workflows the AI Workspace automates in Predikt AI, and why they are mission-critical.
- Why "a chatbot on top of the data" was not enough: people and agents need to work on the same tasks, with approvals.
- Constraints: data isolation between customers, auditability, cost, latency.

## Architecture at a glance

```mermaid
flowchart LR
  U[Employees] <--> W[AI Workspace UI<br/>Next.js]
  W <--> O[Orchestrator<br/>LangGraph + Deep Agents]
  O --> A1[Specialist agents]
  A1 <--> M[MCP servers]
  M --> P[(Platform data<br/>Supabase / PostgreSQL)]
  M --> X[External systems<br/>ClickUp, HubSpot, Jira...]
  A1 <--> G[GraphRAG<br/>Neo4j knowledge graph]
  O --> L[LangSmith<br/>tracing and evals]
```

- Walk through the request lifecycle, from a user's question to an approved action.

## Agents: LangGraph and Deep Agents

- Why LangGraph for orchestration: explicit state, checkpoints, human-in-the-loop interrupts.
- Where Deep Agents fit: planning, sub-agents, long-running tasks.
- How agents are split by responsibility, and how they hand work to each other.

## Tools through MCP

- Why MCP as the boundary between agents and platform data or external systems.
- How tool permissions follow the user's own permissions.
- Lessons on tool design: granularity, descriptions, error messages agents can act on.

## Grounding with GraphRAG

- What goes into the Neo4j knowledge graph (accounts, projects, people, resources, finances) and how it stays in sync.
- Graph traversal plus vector search (pgvector) versus plain vector RAG: where each wins.
- Examples of business questions that need the graph.

## People and agents working together

- Approval flows: proposing versus executing actions.
- How the workspace shows what an agent did and why.

## Testing and observability

- How I tested agent behaviour: evaluation datasets, LangSmith traces, regression checks.
- Production signals worth tracking: cost per task, tool error rate, escalation rate.

## What I would do differently

- Decisions that paid off, and ones I would revisit.

## Takeaways

- Three to five points a reader can apply to their own agentic system.
