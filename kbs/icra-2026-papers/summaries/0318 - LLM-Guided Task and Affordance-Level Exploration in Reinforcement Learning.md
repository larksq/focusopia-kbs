---
doc_type: short
full_text: sources/0318 - LLM-Guided Task and Affordance-Level Exploration in Reinforcement Learning.md
---

# 0318. LLM-Guided Task and Affordance-Level Exploration in Reinforcement Learning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** LLM-Guided Task and Affordance-Level Exploration in Reinforcement Learning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.16615v2
- PDF: https://arxiv.org/pdf/2509.16615v2

## Abstract-backed summary

Reinforcement learning (RL) is a promising approach for robotic manipulation, but it can suffer from
low sample efficiency and requires extensive exploration of large state-action spaces. Recent
methods leverage the commonsense knowledge and reasoning abilities of large language models (LLMs)
to guide exploration toward more meaningful states. However, LLMs can produce plans that are
semantically plausible yet physically infeasible, yielding unreliable behavior. We introduce
LLM-TALE, a framework that uses LLMs' planning to directly steer RL exploration. LLM-TALE integrates
planning at both the task level and the affordance level, improving learning efficiency by directing
agents toward semantically meaningful actions. Unlike prior approaches that assume optimal
LLM-generated plans or rewards, LLM-TALE corrects suboptimality online and explores multimodal
affordance-level plans without human supervision. We evaluate LLM-TALE on pick-and-place tasks in
standard RL benchmarks, observing improvements in both sample efficiency and success rates over
strong baselines. Real-robot experiments indicate promising zero-shot sim-to-real transfer. Code and
supplementary material are available at llm-tale.github.io.

## Key concepts

- [[concepts/low-level|Low Level]]
- [[concepts/promising-approach|Promising Approach]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/task-planning|Task Planning]]

## Source note

- [[sources/0318 - LLM-Guided Task and Affordance-Level Exploration in Reinforcement Learning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jelle Luijkx, Runyu Ma, Zlatan Ajanović, Jens Kober

