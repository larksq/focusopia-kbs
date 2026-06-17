---
doc_type: source
venue: CVPR 2026
paper_index: 518
---

# 0518. UniT: Unified Multimodal Chain-of-Thought Test-time Scaling

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_UniT_Unified_Multimodal_Chain-of-Thought_Test-time_Scaling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_UniT_Unified_Multimodal_Chain-of-Thought_Test-time_Scaling_CVPR_2026_paper.pdf
- Authors: Chen, Leon Liangyu, Ma, Haoyu, Fan, Zhipeng, Huang, Ziqi, Sinha, Animesh, Dai, Xiaoliang, Wang, Jialiang, He, Zecheng, Yang, Jianwei, Li, Chunyuan, Sun, Junzhe, Wang, Chu, Yeung-Levy, Serena, Juefei-Xu, Felix
- Local PDF: not downloaded

## Linked summary

- [[summaries/0518 - UniT - Unified Multimodal Chain-of-Thought Test-time Scaling]]

## Concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/multimodal-chain-of-thought-reasoning|Multimodal Chain-of-Thought Reasoning]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Abstract

Unified models can handle both multimodal understanding and generation within a single architecture,
yet they typically operate in a single pass without iteratively refining their outputs. Many
multimodal tasks, especially those involving complex spatial compositions, multiple interacting
objects, or evolving instructions, require decomposing instructions, verifying intermediate results,
and making iterative corrections. While test-time scaling (TTS) has demonstrated that allocating
additional inference compute for iterative reasoning substantially improves language model
performance, extending this paradigm to unified multimodal models remains an open challenge.We
introduce UniT, a framework for multimodal chain-of-thought test-time scaling that enables a single
unified model to reason, verify, and refine across multiple rounds. UniT combines agentic data
synthesis, unified model training, and flexible test-time inference to elicit cognitive behaviors
including verification, subgoal decomposition, and content memory. Our key findings are: (1) unified
models trained on short reasoning trajectories generalize to longer inference chains at test time;
(2) sequential chain-of-thought reasoning provides a more scalable and compute-efficient TTS
strategy than parallel sampling; (3) training on generation and editing trajectories improves
out-of-distribution visual reasoning. These results establish multimodal test-time scaling as an
effective paradigm for advancing both generation and understanding in unified models.

