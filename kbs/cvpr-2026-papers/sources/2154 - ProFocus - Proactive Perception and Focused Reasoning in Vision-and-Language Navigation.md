---
doc_type: source
venue: CVPR 2026
paper_index: 2154
---

# 2154. ProFocus: Proactive Perception and Focused Reasoning in Vision-and-Language Navigation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xue_ProFocus_Proactive_Perception_and_Focused_Reasoning_in_Vision-and-Language_Navigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xue_ProFocus_Proactive_Perception_and_Focused_Reasoning_in_Vision-and-Language_Navigation_CVPR_2026_paper.pdf
- Authors: Xue, Wei, Li, Mingcheng, Wu, Xuecheng, Tang, Jingqun, Yang, Dingkang, Zhang, Lihua
- Local PDF: not downloaded

## Linked summary

- [[summaries/2154 - ProFocus - Proactive Perception and Focused Reasoning in Vision-and-Language Navigation]]

## Concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/vision-and-language-navigation|Vision-and-Language Navigation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-navigation|Vision-Language Navigation]]

## Abstract

Vision-and-Language Navigation (VLN) requires agents to accurately perceive complex visual
environments and reason over navigation instructions and histories. However, existing methods
passively process redundant visual inputs and treat all historical contexts indiscriminately,
resulting in inefficient perception and unfocused reasoning. To address these challenges, we propose
ProFocus, a training-free progressive framework that unifies Proactive Perception and Focused
Reasoning through collaboration between large language models (LLMs) and vision-language models
(VLMs). For proactive perception, ProFocus transforms panoramic observations into structured
ego-centric semantic maps, enabling the orchestration agent to identify missing visual information
needed for reliable decision-making, and to generate targeted visual queries with corresponding
focus regions that guide the perception agent to acquire the required observations. For focused
reasoning, we propose Branch-Diverse Monte Carlo Tree Search (BD-MCTS) to identify top-k high-value
waypoints from extensive historical candidates. The decision agent focuses reasoning on the
historical contexts associated with these waypoints, rather than considering all historical
waypoints equally. Extensive experiments validate the effectiveness of ProFocus, achieving
state-of-the-art performance among zero-shot methods on R2R and REVERIE benchmarks.

