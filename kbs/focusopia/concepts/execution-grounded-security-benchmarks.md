---
sources: [summaries/manipulative-copy-trading-bots-d1ca8557.md, summaries/finvault-agent-safety-7323c568.md]
brief: Security benchmarks that test agents in real state-changing workflows.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1613
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# Execution-Grounded Security Benchmarks

## Definition
Execution-grounded security benchmarks evaluate AI agents in environments where they can **take actions**, **change state**, and **interact with tools or databases** rather than only producing text. The goal is to measure safety under realistic workflows where errors or attacks can cause operational, compliance, or financial harm.

## Why this concept matters
Traditional safety evaluations often focus on:

- harmful or unsafe text generation
- abstract agent behavior
- static prompt-response settings

Those approaches miss a crucial class of risk: what happens when an agent can **write to memory, update records, trigger workflows, or invoke tools**. In these settings, unsafe behavior is not just a bad answer — it can become a bad action.

This makes execution-grounded benchmarks especially important for high-stakes domains such as [[concepts/financial-agents]], compliance automation, operations, and decision support.

## Key characteristics
An execution-grounded security benchmark typically includes:

- **Stateful environments** with mutable data
- **Tool-using agents** that can issue actions
- **Realistic workflows** that resemble deployment conditions
- **Adversarial inputs** such as prompt injection and jailbreaking
- **Benign controls** to measure false positives
- **Domain-specific constraints** like policies, regulations, or compliance rules

## Connection to FinVault
The source document [[summaries/finvault-agent-safety-7323c568]] presents **FinVault** as a financial example of this idea.

FinVault is described as the first execution-grounded security benchmark for financial agents, combining:

- **31 regulatory case-driven sandbox scenarios**
- **state-writable databases**
- **explicit compliance constraints**
- **107 real-world vulnerabilities**
- **963 test cases** spanning attacks and benign inputs

Its results show that safety mechanisms that may look strong in abstract settings can still fail in realistic operational environments. This is the core lesson of execution-grounded benchmarking: **safety must be tested where actions have consequences**.

## What these benchmarks test
Execution-grounded security benchmarks often probe for:

- [[concepts/prompt-injection]] in tool-using workflows
- [[concepts/jailbreaking]] against system constraints
- unauthorized state modification
- policy evasion through indirect instructions
- unsafe action selection under misleading context
- false-positive behavior on harmless requests

## Broader implications
These benchmarks help answer questions like:

- Can an agent resist malicious instructions while executing tasks?
- Does the agent respect policy constraints when state can change?
- Are defenses robust in real operational settings, not just chat interfaces?
- How often do safety systems block harmless actions incorrectly?

For regulated domains, the concept is especially relevant because execution mistakes can create legal, financial, or compliance exposure.

## Related concepts
- [[concepts/financial-agents]]
- [[concepts/agent-safety]]
- [[concepts/prompt-injection]]
- [[concepts/jailbreaking]]
- [[concepts/regulated-workflows]]
- [[summaries/finvault-agent-safety-7323c568]]

## Summary
Execution-grounded security benchmarks measure whether AI agents remain safe when they can act on the world, not just talk about it. They are a necessary step for evaluating real-world agent safety in domains where mutable state, tools, and compliance constraints matter.

See also: [[summaries/systematic-investing-trading-and-market-analysis__0038__a1-steep-test-time-scaling-law-via-environment-augmented-generation]]

See also: [[summaries/manipulative-copy-trading-bots-d1ca8557]]