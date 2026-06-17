---
doc_type: short
full_text: sources/1079 - SFCo-Nav - Efficient Zero-Shot Visual Language Navigation Via Collaboration of Slow LLM and Fast Attributed Graph Alignment.md
---

# 1079. SFCo-Nav: Efficient Zero-Shot Visual Language Navigation Via Collaboration of Slow LLM and Fast Attributed Graph Alignment

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SFCo-Nav: Efficient Zero-Shot Visual Language Navigation Via Collaboration of Slow LLM and Fast Attributed Graph Alignment
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.01477v1
- PDF: https://arxiv.org/pdf/2603.01477v1

## Abstract-backed summary

Recent advances in large vision-language models (VLMs) and large language models (LLMs) have enabled
zero-shot approaches to visual language navigation (VLN), where an agent follows natural language
instructions using only ego perception and reasoning. However, existing zero-shot methods typically
construct a naive observation graph and perform per-step VLM-LLM inference on it, resulting in high
latency and computation costs that limit real-time deployment. To address this, we present SFCo-Nav,
an efficient zero-shot VLN framework inspired by the principle of slow-fast cognitive collaboration.
SFCo-Nav integrates three key modules: 1) a slow LLM-based planner that produces a strategic chain
of subgoals, each linked to an imagined object graph; 2) a fast reactive navigator for real-time
object graph construction and subgoal execution; and 3) a lightweight asynchronous slow-fast bridge
aligns advanced structured, attributed imagined and perceived graphs to estimate navigation
confidence, triggering the slow LLM planner only when necessary. To the best of our knowledge,
SFCo-Nav is the first slow-fast collaboration zero-shot VLN system supporting asynchronous LLM
triggering according to the internal confidence. Evaluated on the public R2R and REVERIE benchmarks,
SFCo-Nav matches or exceeds prior state-of-the-art zero-shot VLN success rates while cutting total
token consumption per trajectory by over 50% and running more than 3.5 times faster. Finally, we
demonstrate SFCo-Nav on a legged robot in a hotel suite, showcasing its efficiency and practicality
in indoor environments.

## Key concepts

- [[concepts/language-instructions|Language Instructions]]
- [[concepts/natural-language|Natural Language]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/1079 - SFCo-Nav - Efficient Zero-Shot Visual Language Navigation Via Collaboration of Slow LLM and Fast Attributed Graph Alignment]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Chaoran Xiong, Litao Wei, Xinhao Hu, Kehui Ma, Ziyi Xia, Zixin Jiang, Zhen Sun, Ling Pei

