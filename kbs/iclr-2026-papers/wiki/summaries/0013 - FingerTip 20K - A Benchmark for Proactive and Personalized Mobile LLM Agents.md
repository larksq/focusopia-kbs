---
doc_type: short
full_text: sources/0013 - FingerTip 20K - A Benchmark for Proactive and Personalized Mobile LLM Agents.md
---

# FingerTip 20K: A Benchmark for Proactive and Personalized Mobile LLM Agents

## Overview
FingerTip 20K is an accepted ICLR 2026 poster paper that introduces a new benchmark for evaluating [[concepts/mobile-agents|mobile GUI agents]] with two underexplored capabilities: **proactive task suggestion** and **personalized task execution**. The paper argues that current mobile agents are still overly dependent on explicit user instructions and mostly optimize execution success, while ignoring contextual cues and user preference differences.

## Main contribution
The central contribution is the **FingerTip 20K benchmark**, built from **20,000 unique human demonstrations** of multi-step Android interactions collected from real users over long-term everyday device usage. Unlike isolated task datasets, this benchmark preserves richer user context such as location, time, profile information, and historical intent, making it suitable for studying [[concepts/personalization|personalization]] and context-aware agent behavior.

## What the benchmark adds
FingerTip 20K defines two new evaluation tracks:

1. **Proactive task suggestions**  
   Agents must infer useful actions from environment observations and a user’s prior intents, rather than waiting for an explicit command.

2. **Personalized task execution**  
   Agents must adapt their action trajectories to match individual user preferences, not just complete the task successfully.

These tracks shift the focus from pure task completion toward more human-centered mobile assistance.

## Findings
The paper reports that both proposed tracks are **substantially challenging** for existing agents, especially when they must exploit user-related signals. A human study shows a large gap between current systems and human performance, reinforcing the difficulty of proactive and personalized mobile assistance.

At the same time, fine-tuning a model on the collected data improves its ability to use user information and yields stronger results, suggesting that the benchmark and dataset can support progress toward more user-oriented agents.

## Why it matters
FingerTip 20K highlights a broader shift in agent evaluation:

- from explicit instruction following to **[[concepts/proactive-agents|proactive agents]]**
- from generic execution metrics to **trajectory and preference-sensitive evaluation**
- from one-off tasks to **long-term, context-rich interaction histories**

This makes the benchmark relevant for research on mobile assistants, contextual reasoning, user modeling, and adaptive agent policies.

## Source links
- OpenReview: https://openreview.net/forum?id=n3iFV0gLMc
- PDF: https://openreview.net/pdf/cbf208b8878278df6d9e76dd729e08e9ed162f46.pdf
- Code: https://github.com/tsinghua-fib-lab/FingerTip-20K

## Metadata
- Venue: ICLR 2026 Poster
- Primary area: datasets and benchmarks
- Authors: Qinglong Yang, Haoming Li, Haotian Zhao, Xiaokai Yan, Jingtao Ding, Fengli Xu, Yong Li
- Keywords: Mobile Agent, LLM Agent, GUI, Proactive Agent, Personalization


## Related Concepts
- [[concepts/proactive-agents]]
- [[concepts/personalization]]
- [[concepts/dataset-benchmarking]]
- [[concepts/instruction-tuning]]
- [[concepts/multi-modal-learning]]
- [[concepts/preference-based-optimization]]
- [[concepts/task-conditioned-control]]
