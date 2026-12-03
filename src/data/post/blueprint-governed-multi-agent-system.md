---
title: 'Blueprint architecture for a governed multi-agent system'
excerpt: 'A blueprint for a system where people and AI agents share one context to run complex business workflows under human governance: a LangGraph orchestrator, Deep Agents personas and specialists, three MCP servers (CRUD, a Cube.dev semantic layer and a Neo4j ontology), and knowledge that agents learn and users govern.'
image: ~/assets/images/blog/governed-multi-agent-cover.jpg
imageAlt: 'A glass carafe and a white cup on a dark table, with chairs around it and an abstract painting on the wall'
publishDate: 2026-12-01T00:00:00Z
# Set to false when the article is ready. Drafts are not built or listed.
draft: true
category: Software architecture
tags:
  - agentic ai
  - langgraph
  - deep agents
  - mcp
  - knowledge graph
  - c4
  - architecture
  - human in the loop
author: Petar Gadzhev
---

I am the architect of AI Workspace, and a hands-on one: besides the architecture, I also did implementation, testing and troubleshooting. The system serves small and medium-sized IT professional services businesses.

This post is a blueprint rather than a finished story. Most of the architecture is already in place; a few parts are still work in progress, and I mark them as such (see [Where it stands today](#where-it-stands-today)). You will get the architecture and its trade-offs. Lessons learned, and a deep dive into each container of the architecture, will follow in later posts.

## What is AI Workspace

This is a collaboration tool where users and agents work together by sharing one context (domain knowledge, business data and rules, procedural runbooks, preferences and facts) to produce deliverables and trigger business flows. The workspace consists of a chat interface through which users can start an already pre-defined workflow or start an ad hoc conversation with an agent and other users. Pre-defined workflows are repeatable work that involves multiple steps like planning, decision making, information collection, verification, review and execution.

Agents help to automate as much as possible and reach out to users for input when they lack the knowledge on how to proceed or do not have enough information. Sometimes they ask users for approval or confirmation of their actions. A conversation can include multiple users, so that people with various roles and agents with various capabilities coordinate better to handle more complex workflows that span many business domains and require broad technical and operational expertise. The workspace sits on top of a system with multiple modules, a user interface, APIs and ACL rules. Users can open it from anywhere within the user interface, and it also adds the current module, business domain and business entity to its context.

## Why an AI Workspace

It is a way to automate complex workflows with the governance of users. Not every workflow needs such a tool, because some are deterministic and fairly simple. But the ones with high complexity and dynamic execution, due to often changing business requirements or landscape, are best suited to be handled by AI Workspace. As the agents learn from their interactions with users, it becomes much easier for users to adjust existing workflows or add new ones in order to quickly adapt to business needs. Learning here means memory, not training: the model stays the same, and what changes is the verified knowledge, playbooks and prompts the agents retrieve. The value that such automation brings is that operational teams become more effective and management teams quickly get better visibility into the performance of the business.

## How it works

Users ask agents to carry out complex tasks that usually require planning, data collection, decision making, execution and verification, and mostly produce deliverables like created or updated business data, reports or documents. A single conversation can include multiple users and several agents.

### Agents

Every request enters an orchestrator graph built with LangGraph that does: 1) classification of the request (complexity, subject-matter scoping), 2) routing to the most appropriate Persona Deep Agent, or 3) plan-execute mode involving multiple Persona Deep Agents. Each Persona Deep Agent is a subject-matter expert in a given domain of the business (Project Manager, Finance Manager, Sales Manager, Delivery Manager, Resourcing Manager), and it holds business domain knowledge and procedural knowledge. Persona Deep Agents have Specialist Subagents that are technical and operational experts. They do the work that Persona agents have planned.

```mermaid
flowchart TB
  accTitle: Agent harness components (C4 level 3)
  in(["Task from agent queue<br/>(message + module/entity context)"])

  subgraph H["Agent harness [Container]"]
    cls["<b>Classifier</b><br/><i>[LangGraph node]</i><br/>Complexity, subject-matter scope"]
    rt{"Route"}
    pe["<b>Planner / plan-execute</b><br/><i>[LangGraph node]</i><br/>Splits work across personas"]
    P["<b>Persona Deep Agents</b><br/><i>[Deep Agents]</i><br/>Project, Finance, Sales,<br/>Delivery, Resourcing Manager<br/>Domain + procedural knowledge"]
    sa["<b>Specialist subagents</b><br/><i>[Deep Agents subagents]</i><br/>Preselected tools + skills"]
    gates["<b>Gates</b><br/>Validation, plan review,<br/>tool approval → interrupt"]
    mem["<b>Memory</b><br/>Short-term (checkpoints)<br/>Long-term (verified knowledge)"]
    learn["<b>Learning</b><br/>Hot path: semantic<br/>Cold path: procedural, episodic"]
    fw["<b>Knowledge gates</b><br/>Quorum, authority,<br/>semantic firewall"]
  end

  in --> cls --> rt
  rt -- "single domain" --> P
  rt -- "multi-domain" --> pe --> P
  P -- "delegate tasks" --> sa
  sa -- "MCP tool calls" --> tools[("MCP servers")]
  P & sa --> gates
  gates -. "interrupt: plan review, decision,<br/>missing input, approval" .-> usr(["Users"])
  P & sa <--> mem
  learn --> fw --> mem
  P -. "conversation" .-> learn
  class cls,pe,P,sa,gates,mem,learn,fw component
  class tools,usr,in existing
  class learn,fw planned
```

The aim of the collaboration is for agents to execute complex workflows with minimal supervision from users, but with governance from users: they review the agents' planned work, revise the expected deliverables, provide input and approve critical actions.

### Rich responses

Agents are equipped with an A2UI component catalog, so that their responses can be rendered with rich UI components and not only as markdown. A2UI is declarative: the agent describes which components to show, and the client renders them from its own trusted catalog, so the agent never sends executable code to the browser.

### Tools

Tooling is provided by three built-in MCP servers that agents use: CRUD for business data, a semantic layer for business KPI metrics, and an ontology layer for the business domain schema, the business domain KPI catalog, and business entity query, search and aggregation. All of the MCP servers work with data from the Platform itself, a SaaS product with a relational database and a GraphQL API, and they apply the same access rules as the Platform (see _Delegated Access vs. Data Copies_ below).

## The architecture

At the highest level, the AI Workspace is a new system next to the existing Platform. Users reach it from inside the Platform, and it reads and changes Platform data on their behalf. The models run on Google Vertex AI in the organization's own Google Cloud project, so prompts and business data are processed within the organization's cloud environment, in a chosen region, and are not used to train Google's models.

```mermaid
flowchart TB
  accTitle: System context (C4 level 1)
  user["<b>Business user</b><br/><i>[Person]</i><br/>Project, finance, sales, delivery<br/>and resourcing roles"]

  subgraph ORG["Organization [Enterprise boundary]"]
    ws["<b>AI Workspace</b><br/><i>[Software System]</i><br/>Shared conversations where users and<br/>agents plan, decide and execute workflows"]
    platform["<b>Platform</b><br/><i>[Software System, existing SaaS]</i><br/>Business modules, data, ACL rules,<br/>GraphQL API and serverless workflows"]
    llm["<b>Vertex AI</b><br/><i>[Software System, Google Cloud]</i><br/>Managed models in the<br/>organization's cloud project"]
  end

  user -- "Starts workflows, chats, reviews plans,<br/>gives input, approves actions" --> ws
  user -- "Works in business modules<br/>and opens the Workspace from them" --> platform
  ws -- "Reads and changes business data<br/>with the user's delegated access (MCP)" --> platform
  ws -- "Model calls" --> llm
  class user person
  class ws system
  class platform,llm existing
```

Inside, it splits into the Platform, an MCP layer and the AI Workspace itself. Containers with a dashed border are part of the blueprint but not yet built in this form.

```mermaid
---
config:
  layout: elk
---
flowchart TB
  accTitle: Containers (C4 level 2)
  user["<b>Business user</b><br/><i>[Person]</i>"]

  subgraph PL["Platform [Software System]"]
    pui["<b>Platform UI</b><br/><i>[Web app]</i><br/>Hosts the Workspace panel<br/>with module/entity context"]
    papi["<b>Platform API</b><br/><i>[GraphQL]</i><br/>Business operations, ACL"]
    pauth["<b>Auth</b><br/><i>[Container]</i><br/>Identity, ACL, multitenancy"]
    pdb[("<b>Platform DB</b><br/><i>[Relational, RLS]</i><br/>Primary + read replicas,<br/>business data, vectors")]
  end

  subgraph MCP["MCP layer"]
    crud["<b>CRUD MCP</b><br/><i>[MCP server]</i><br/>Thin wrapper around the API"]
    sem["<b>Semantic MCP</b><br/><i>[MCP server, Cube.dev]</i><br/>Pre-aggregated KPI metrics"]
    onto["<b>Ontology MCP</b><br/><i>[MCP server]</i><br/>Schema, KPI catalog,<br/>entity search/aggregation"]
    neo[("<b>Knowledge graph</b><br/><i>[Neo4j]</i><br/>Entities, relationships,<br/>KPIs, embeddings")]
  end

  subgraph WS["AI Workspace [Software System]"]
    wui["<b>Workspace UI</b><br/><i>[Chat panel]</i><br/>Renders markdown<br/>and A2UI components"]
    wapi["<b>Workspace API</b><br/><i>[Container]</i><br/>Auth, messages, intent,<br/>routing, streaming, ingestion"]
    q[["<b>Agent queue</b><br/><i>[Message broker]</i><br/>Agent tasks and events"]]
    orch["<b>Task orchestration</b><br/><i>[Workers]</i><br/>Run the agent harness<br/>with delegated access"]
    harness["<b>Agent harness</b><br/><i>[LangGraph + Deep Agents]</i><br/>Orchestrator, personas,<br/>specialists, memory, learning"]
    wdb[("<b>Workspace DB</b><br/><i>[Relational + vectors]</i><br/>Sessions, messages, feedback,<br/>prompts, attachment embeddings")]
    vault[("<b>Vault</b><br/><i>[Secrets store]</i><br/>OAuth connections<br/>per user / org")]
    store[("<b>Storage</b><br/><i>[Object store]</i><br/>User attachments")]
  end

  llm["<b>Vertex AI</b><br/><i>[Google Cloud, managed]</i><br/>Models in the organization's<br/>cloud project"]

  user -- "chats, reviews,<br/>approves" --> wui
  user -- "works in modules" --> pui
  pui -. "embeds, passes<br/>module/entity context" .-> wui
  wui -- "HTTPS + event stream" --> wapi
  wapi --> wdb
  wapi --> store
  wapi -- "enqueue task / consume events" --> q
  q --> orch
  orch --> harness
  orch -- "OAuth tokens" --> vault
  harness -- "publish events" --> q
  harness -- "model calls" --> llm
  harness -- "MCP tool calls" --> crud & sem & onto
  crud --> papi
  papi --> pdb
  papi -. "verifies tokens" .-> pauth
  sem -- "SQL, read replica" --> pdb
  onto --> neo
  pdb -. "seeding / sync" .-> neo
  class user person
  class pui,papi,pauth,pdb existing
  class wui,wapi,q,orch,harness,wdb,vault,store,crud,sem,onto,neo container
  class wapi,q,orch planned
  class llm existing
```

Layers of the architecture:

**Platform (SaaS)**

- Database: RLS, main and read replicas, all business data, vectors
- Auth: ACL, multitenancy
- API: GraphQL
- Workflows: serverless pipelines
- UI

**MCP servers**

- CRUD: a thin wrapper around the API
- Semantic: Cube.dev reading the read replica
- Ontology: Neo4j, seeded initially org by org and then entity by entity, using embeddings

**AI Workspace**

- Database: sessions, session shares, messages, notifications, feedback, pre-defined prompts, attachments and embeddings
- Vault: OAuth connections for MCP servers, stored per user and org
- Storage: attachments from users
- API: authenticate, store messages, detect intent, route to the agent queue, respond back and stream events from the agent queue, parse and store documents, chunk documents, store chunks as embeddings
- Task orchestration: run the agent graph with the user's delegated access, publish agent events
- Harness: the LangGraph orchestrator node, Persona Deep Agents, Specialist Subagents and their system prompts, skills, short-term and long-term memory, a hot path for learning semantic knowledge (facts, constraints) and a cold path for learning procedural knowledge (playbooks, prompts) and episodic knowledge (experiences, edge cases)

Here is how one request moves through it. While the agents work, the harness streams two kinds of events: `activity`, a progress breadcrumb with a scope (orchestrator, persona, specialist, tool or LLM), a phase (start, end or error) and a user-facing label, and `deliverables`, a full snapshot of the deliverables for a scope, where an empty set withdraws them. A run can also stop at a human-in-the-loop interrupt, such as a plan review, a request for input or a tool approval, and it always ends with a message that carries the deliverable.

```mermaid
sequenceDiagram
  accTitle: Request flow
  autonumber
  participant U as User
  participant UI as Workspace UI
  participant API as Workspace API
  participant Q as Agent queue
  participant H as Agent harness
  participant M as MCP servers
  U->>UI: Request (with module and entity context)
  UI->>API: Send message
  API->>API: Authenticate, store, detect intent
  API->>Q: Enqueue agent task
  Q->>H: Run graph with delegated access
  loop While agents work
    H->>M: Tool calls
    M-->>H: Data, results
    H-->>Q: Event: activity (scope, phase, label)
    H-->>Q: Event: deliverables (snapshot per scope)
    Q-->>API: Stream events
    API-->>UI: Live progress, deliverables panel
  end
  opt Human in the loop
    H-->>Q: Interrupt: plan review, input or tool approval
    Q-->>API: Run paused at a checkpoint
    API-->>UI: Show the interrupt
    U->>UI: Approve, revise or answer
    UI->>API: Resume with the decision
    API->>Q: Resume task
    Q->>H: Continue from the checkpoint
  end
  H-->>Q: Final message with the deliverable
  Q-->>API: Result
  API->>API: Store the message
  API-->>UI: Deliverable
```

### Keeping the knowledge graph in sync

The ontology needs the organization's data in Neo4j. When an organization moves to the Growth tier or above, it is seeded in full, one organization at a time; after that, every change to its data is merged into the graph within moments. Both paths share one implementation of how a row becomes a node, so the graph never depends on which path touched a record last.

```mermaid
sequenceDiagram
  accTitle: Knowledge graph seeding and sync
  autonumber
  participant P as Platform
  participant DB as Platform DB
  participant S as Scheduler
  participant SJ as Seed job
  participant G as Knowledge graph
  participant SY as Sync job
  Note over P,SY: Initial seed
  P->>DB: Organization moves to Growth tier or above
  DB->>DB: Register the organization for seeding
  loop Every scheduler tick, until no work is left
    S->>SJ: Run the seed
    SJ->>DB: Claim a batch of organizations (with a lease)
    par Each organization, concurrently
      SJ->>G: Clear the organization's subgraph
      SJ->>DB: Read rows page by page
      SJ->>G: Write nodes, metric catalog, edges, embeddings
    end
    SJ->>DB: Mark ready, or save a cursor to resume, or record the error to retry
  end
  Note over P,SY: Incremental sync
  P->>DB: Insert, update or delete a business row
  DB->>DB: Trigger writes to the sync queue in the same transaction (outbox)
  DB->>SY: Webhook: the queue has work
  SY->>DB: Claim a batch, re-read each live row
  SY->>G: MERGE the node and rebuild its outgoing edges (or remove it)
```

A few choices make this robust. The queue row is written by an `AFTER` trigger in the same transaction as the change, so a rolled-back write takes its queue row with it. The sync job re-reads the live row instead of trusting the queued payload. It rebuilds only the node's outgoing edges, because those are the ones its own columns determine. And a large organization is seeded across several runs, each phase resuming from a cursor instead of starting over.

## Where it stands today

| Part                                                                               | Blueprint                                                                                                | Today                                                                                      |
| ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Agents, MCP servers, knowledge graph seeding and sync, streamed events, interrupts | As described                                                                                             | In place                                                                                   |
| Workspace API                                                                      | Consumes requests, routes them to the task orchestration queue, and streams events from agent executions | The LangGraph Agent Server API, deployed on LangSmith, handles runs and streaming directly |
| Task orchestration                                                                 | A queue with workers that run the agent graph with delegated access                                      | A table with triggers, webhooks and a light transactional outbox                           |
| Learning path                                                                      | Hot and cold paths, knowledge gates and the knowledge lifecycle                                          | Work in progress, not yet verified in production                                           |

## Design trade-offs

### Autonomy vs. Governance

Long-horizon planning and subagent delegation, delivered by the Deep Agents library from LangChain (which runs on LangGraph), give the agents a high level of autonomy. Coupled with the capability to learn, the agents need users less over time.

There are gates that check the correctness and validity of Specialist Subagents' deliverables. These gates might interrupt the agent and ask the user to decide how to proceed. Users also govern the agents through various other interrupts: plan review, decision making, missing data input and tool approval.

Knowledge learned also goes through several stages of verification before it is propagated to other user roles, business entities or the whole organisation. There are quorum and authority gates as well as a semantic firewall:

- **Quorum gate:** a candidate is shared only after it has been confirmed independently enough times, for example learned in several conversations or confirmed by several users.
- **Authority gate:** knowledge that applies to a role, a business entity or the whole organisation must be approved by someone with authority over that scope.
- **Semantic firewall:** a candidate is checked before it is stored, and is quarantined if it contradicts verified knowledge or the ontology, contains instructions aimed at agents, or would carry data across a permission boundary.

### Data Access vs. Context Bloat

Making business decisions and executing complex workflows require a deep understanding of business semantics and business KPIs.

The ontology MCP server is based on Neo4j and stores the business semantics: entities, their properties, relationships and KPIs. For questions that hop across many relationships (account → projects → people → allocations → margin), graph traversal is simpler and faster than LLM-generated SQL with many joins, which is why we chose it over a Text-to-SQL translation layer. The cost is a second copy of the data to keep in sync.

The semantic layer is based on Cube.dev and exposes pre-aggregated business KPI metrics, which makes discovery of critical business performance values fast and consistent, since every agent uses the same metric definitions.

Giving each Specialist Subagent a preselected set of tools and skills keeps each context small: a specialist only sees the schemas of its own tools, skills load their instructions only when needed (progressive disclosure), and raw tool output stays in the subagent's context while only the result goes back to the persona.

### Static Prompts vs. Continuous Learning

Agents gather semantic, episodic and procedural knowledge during the conversation (hot path) and in post-conversation analysis (cold path). Knowledge artifacts have a lifecycle: "candidate" → "verified" or "quarantined". Hot-path candidates are only available during the conversation. Artifacts can become verified once they pass several gates and a firewall, and they apply either to a given business domain (user role, business entity) or to the whole organisation. Knowledge also expires. Once verified, knowledge is applied through two mechanisms: progressive disclosure and discovery tools.

```mermaid
stateDiagram-v2
  accTitle: Knowledge lifecycle
  [*] --> Candidate: learned on hot path<br/>or cold path
  Candidate --> Verified: passes quorum, authority<br/>gates and semantic firewall
  Candidate --> Quarantined: fails a gate
  Candidate --> [*]: conversation ends<br/>(hot-path only)
  Verified --> Expired: expiration time reached
  Quarantined --> [*]
  Expired --> [*]
  note right of Verified
    Scoped to a role, a business
    entity, or the whole organisation
  end note
```

### Delegated Access vs. Data Copies

The Platform enforces permissions in two places: the ACL rules of its GraphQL API and row-level security (RLS) in its database. The semantic and ontology layers read data outside the API, so they can't rely on it alone. Instead, all MCP servers authenticate the user and apply the same ACL rules that the Platform API and the database RLS implement: Cube.dev against the source database and the pre-aggregated metrics store, and Neo4j against its indexes and node properties.

Agents run with the user's delegated access, not as a service account and not by impersonating the user: they act on the user's behalf and with the user's permissions, using the OAuth connections stored in the Vault. An agent therefore never sees or changes more than the user who asked it.

Prompt injection is limited by keeping business data out of the instructions. Agents can reach business data and attachments only through tools, and prompts are never built dynamically from business data or attachments. Text hidden in a record or a document can still reach a model as a tool result, so delegated access and tool approvals limit what an agent could do even if it were misled.

## A worked example

> ✍️ **New section.** One real workflow traced end to end: which persona took it, which specialists ran, which gates fired, what the user approved, and the deliverable.

## What's next

Follow-up posts will cover the lessons learned and go deep into each container of the architecture.

## Takeaways

> ✍️ **New section.** Three to five points readers can apply to their own agentic system.
