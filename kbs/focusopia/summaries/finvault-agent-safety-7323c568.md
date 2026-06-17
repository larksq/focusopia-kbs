---
source_original_title: "FinVault: Benchmarking Financial Agent Safety in Execution-Grounded Environments"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "finvault-agent-safety-7323c568"
source_nickname: "FinVault Agent Safety"
doc_type: short
full_text: sources/finvault-agent-safety-7323c568.md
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

# FinVault Agent Safety

## Overview
FinVault is an execution-grounded security benchmark for [[concepts/financial-agents]] that evaluates how LLM-powered systems behave in realistic financial workflows where agents can invoke tools, write to stateful databases, and trigger compliance-sensitive actions. The paper argues that conventional safety evaluation is too abstract because it misses risks that emerge from mutable execution environments and real operational side effects.

## Core contribution
The benchmark combines:

- **31 regulatory case-driven sandbox scenarios**
- **State-writable databases** with explicit compliance constraints
- **107 real-world vulnerabilities**
- **963 test cases** spanning both attacks and benign inputs

These test cases cover prompt injection, jailbreaking, and financially adapted adversarial inputs, while also including benign examples to measure false positives.

## Main findings
The experiments show that current defense mechanisms transfer poorly to financial agent settings:

- Attack success rates remain high, reaching **up to 50.0%** on state-of-the-art models.
- Even the strongest systems still exhibit **non-negligible vulnerability** with ASR around **6.7%**.
- Safety methods that work in language-only or abstract agent settings are insufficient once real execution and state changes are introduced.

## Why it matters
The paper highlights a key gap in [[concepts/agent-safety]]: financial agents are not just conversational assistants, but systems that can alter records, affect decisions, and interact with regulated processes. That makes them especially vulnerable to [[concepts/prompt-injection]], [[concepts/jailbreaking]], and other execution-level attacks.

For systematic investing and trading workflows, this is relevant wherever agents are used for:

- research and screening
- compliance checks
- portfolio or risk operations
- trade-adjacent automation
- database-backed decision support

## Implications
FinVault suggests that financial AI systems need defenses designed specifically for:

- execution-grounded workflows
- state mutation and persistence
- compliance-aware action constraints
- false-positive control in regulated environments
- domain-specific adversarial testing

## Open questions
- How should financial agent safety be measured beyond content filtering?
- What defenses can reliably protect mutable, tool-using agents?
- How can benchmarks model realistic financial compliance and operational risk?
- Which classes of attacks are unique to finance vs. general agent settings?

## Related concepts
- [[concepts/financial-agents]]
- [[concepts/agent-safety]]
- [[concepts/prompt-injection]]
- [[concepts/jailbreaking]]
- [[concepts/regulated-workflows]]

## Source
arXiv: *FinVault: Benchmarking Financial Agent Safety in Execution-Grounded Environments* by Zhi Yang et al. (2026-01-09).

## Related Concepts
- [[concepts/execution-grounded-security-benchmarks]]
- [[concepts/financial-agent-safety]]
- [[concepts/financial-llm-benchmarking]]
- [[concepts/agentic-ai-in-finance]]
- [[concepts/testing-as-feedback-loop]]
- [[concepts/memory-augmented-agents]]
- [[concepts/multi-agent-software-development]]
