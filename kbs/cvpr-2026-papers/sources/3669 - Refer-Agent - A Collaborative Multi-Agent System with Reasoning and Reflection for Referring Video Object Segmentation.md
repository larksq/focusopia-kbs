---
doc_type: source
venue: CVPR 2026
paper_index: 3669
---

# 3669. Refer-Agent: A Collaborative Multi-Agent System with Reasoning and Reflection for Referring Video Object Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Refer-Agent_A_Collaborative_Multi-Agent_System_with_Reasoning_and_Reflection_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Refer-Agent_A_Collaborative_Multi-Agent_System_with_Reasoning_and_Reflection_for_CVPR_2026_paper.pdf
- Authors: Jiang, Haichao, Liang, Tianming, Zheng, Wei-Shi, Hu, Jian-Fang
- Local PDF: not downloaded

## Linked summary

- [[summaries/3669 - Refer-Agent - A Collaborative Multi-Agent System with Reasoning and Reflection for Referring Video Object Segmentation]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/offline-multi-agent-reinforcement-learning|Offline Multi-Agent Reinforcement Learning]]
- [[concepts/referring-segmentation|Referring Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Referring Video Object Segmentation (RVOS) aims to segment objects in videos based on textual
queries. Current methods mainly rely on large-scale supervised fine-tuning (SFT) of Multi-modal
Large Language Models (MLLMs). However, this paradigm suffers from heavy data dependence and limited
scalability against the rapid evolution of MLLMs. Although recent zero-shot approaches offer a
flexible alternative, their performance remains significantly behind SFT-based methods, due to the
straightforward workflow designs. To address these limitations, we propose Refer-Agent, a
collaborative multi-agent system with alternating reasoning-reflection mechanisms. This system
decomposes RVOS into step-by-step reasoning process. During reasoning, we introduce a Coarse-to-Fine
frame selection strategy to ensure the frame diversity and textual relevance, along with a Dynamic
Focus Layout that adaptively adjusts the agent's visual focus.Furthermore, we propose a
Chain-of-Reflection mechanism, which employs a Questioner-Responder pair to generate a
self-reflection chain, enabling the system to verify intermediate results and generates feedback for
next-round reasoning refinement. Extensive experiments on five challenging benchmarks demonstrate
that Refer-Agent significantly outperforms state-of-the-art methods, including both SFT-based models
and zero-shot approaches.Moreover, Refer-Agent is flexible and enables fast integration of new MLLMs
without any additional fine-tuning costs. Code will be released.

