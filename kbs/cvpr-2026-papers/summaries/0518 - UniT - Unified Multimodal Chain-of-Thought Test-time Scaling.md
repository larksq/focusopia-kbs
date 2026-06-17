---
doc_type: short
full_text: sources/0518 - UniT - Unified Multimodal Chain-of-Thought Test-time Scaling.md
---

# 0518. UniT: Unified Multimodal Chain-of-Thought Test-time Scaling

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniT: Unified Multimodal Chain-of-Thought Test-time Scaling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_UniT_Unified_Multimodal_Chain-of-Thought_Test-time_Scaling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_UniT_Unified_Multimodal_Chain-of-Thought_Test-time_Scaling_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/multimodal-chain-of-thought-reasoning|Multimodal Chain-of-Thought Reasoning]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Source note

- [[sources/0518 - UniT - Unified Multimodal Chain-of-Thought Test-time Scaling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Leon Liangyu, Ma, Haoyu, Fan, Zhipeng, Huang, Ziqi, Sinha, Animesh, Dai, Xiaoliang, Wang, Jialiang, He, Zecheng, Yang, Jianwei, Li, Chunyuan, Sun, Junzhe, Wang, Chu, Yeung-Levy, Serena, Juefei-Xu, Felix

