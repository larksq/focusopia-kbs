---
source_original_title: "IteRate: Autonomous AI Synthesis of In-Kernel eBPF Wi-Fi Rate Control Algorithms"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "iterate-wi-fi-rate-control-1ef4faec"
source_nickname: "IteRate Wi-Fi Rate Control"
doc_type: short
full_text: sources/iterate-wi-fi-rate-control-1ef4faec.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/b-rep-grounding-2241
---

# IteRate Wi-Fi Rate Control

## Overview
IteRate is an autonomous research system that uses a multi-agent AI workflow to design, deploy, and evaluate Wi-Fi rate control algorithms directly inside the Linux kernel via eBPF. The paper argues that wireless rate adaptation has remained stuck on hand-tuned heuristics such as Minstrel-HT, and shows that an agentic loop can discover better policies through experiment-driven iteration.

## Key ideas
- **Autonomous scientific loop**: The system formulates hypotheses, writes code, deploys it to hardware, gathers telemetry, and iterates based on results with no human-in-the-loop intervention.
- **Kernel-level programmability**: A new kernel module exposes per-frame telemetry, including modulation and coding schemes (MCS) and retry counts, to eBPF programs.
- **Structured multi-agent architecture**: Specialized agents handle algorithm design, experiment execution, and data analysis, coordinated by a persistent, hypothesis-driven research protocol.
- **Closed-loop deployment pipeline**: IteRate automates cross-compilation, deployment, and evaluation of in-kernel logic on embedded Wi-Fi targets.

## Findings
On a 58-node testbed across five workloads, IteRate outperforms the well-known Minstrel baseline with:
- **21% faster web-page loads**
- **7% higher video QoE**
- **21% higher peak throughput**

## Why it matters
This work is a concrete example of [[concepts/autonomous-agentic-research]], [[concepts/program-synthesis]], and [[concepts/symbolic-reasoning]] applied to a systems problem. It suggests that AI agents can be effective when paired with:
- strong environment hooks,
- measurable feedback loops,
- and a disciplined experimental protocol.

## Related concepts
- [[concepts/autonomous-agentic-research]]
- [[concepts/closed-loop-optimization]]
- [[concepts/kernel-level-ai-systems]]
- [[concepts/eBPF-programming]]
- [[concepts/experimental-ai-for-systems]]

## Notes
The paper is less about traditional symbolic reasoning in a pure theorem-proving sense and more about using agentic synthesis plus telemetry-driven experimentation to improve a hard systems control policy. That makes it relevant to broader themes of [[concepts/abstraction-discovery]] and [[concepts/iterative-program-synthesis]].

## Related Concepts
- [[concepts/closed-loop-ai-optimization]]
- [[concepts/autonomous-labs]]
- [[concepts/experiment-as-code]]
- [[concepts/solver-in-the-loop-training]]
- [[concepts/hybrid-symbolic-numeric-methods]]
- [[concepts/program-induction]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/offline-online-optimization]]
- [[concepts/grounded-physical-verification]]
- [[concepts/world-model-planning]]
- [[concepts/exploration-exploitation-tradeoff]]
