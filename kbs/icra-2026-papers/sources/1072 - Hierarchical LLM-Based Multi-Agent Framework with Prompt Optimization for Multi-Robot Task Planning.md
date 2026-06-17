---
doc_type: source
venue: ICRA 2026
paper_index: 1072
---

# 1072. Hierarchical LLM-Based Multi-Agent Framework with Prompt Optimization for Multi-Robot Task Planning

## Provenance

- arXiv: http://arxiv.org/abs/2602.21670v2
- PDF: https://arxiv.org/pdf/2602.21670v2
- Authors: Tomoya Kawabe, Rin Takano
- Local PDF: not downloaded

## Linked summary

- [[summaries/1072 - Hierarchical LLM-Based Multi-Agent Framework with Prompt Optimization for Multi-Robot Task Planning]]

## Concepts

- [[concepts/multi-agent|Multi Agent]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/task-planning|Task Planning]]

## Abstract

Multi-robot task planning requires decomposing natural-language instructions into executable actions
for heterogeneous robot teams. Conventional Planning Domain Definition Language (PDDL) planners
provide rigorous guarantees but struggle to handle ambiguous or long-horizon missions, while large
language models (LLMs) can interpret instructions and propose plans but may hallucinate or produce
infeasible actions. We present a hierarchical multi-agent LLM-based planner with prompt
optimization: an upper layer decomposes tasks and assigns them to lower-layer agents, which generate
PDDL problems solved by a classical planner. When plans fail, the system applies TextGrad-inspired
textual-gradient updates to optimize each agent's prompt and thereby improve planning accuracy. In
addition, meta-prompts are learned and shared across agents within the same layer, enabling
efficient prompt optimization in multi-agent settings. On the MAT-THOR benchmark, our planner
achieves success rates of 0.95 on compound tasks, 0.84 on complex tasks, and 0.60 on vague tasks,
improving over the previous state-of-the-art LaMMA-P by 2, 7, and 15 percentage points respectively.
An ablation study shows that the hierarchical structure, prompt optimization, and meta-prompt
sharing contribute roughly +59, +37, and +4 percentage points to the overall success rate.

