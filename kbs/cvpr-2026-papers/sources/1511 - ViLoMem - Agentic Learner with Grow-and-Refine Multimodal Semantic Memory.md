---
doc_type: source
venue: CVPR 2026
paper_index: 1511
---

# 1511. ViLoMem: Agentic Learner with Grow-and-Refine Multimodal Semantic Memory

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bo_ViLoMem_Agentic_Learner_with_Grow-and-Refine_Multimodal_Semantic_Memory_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bo_ViLoMem_Agentic_Learner_with_Grow-and-Refine_Multimodal_Semantic_Memory_CVPR_2026_paper.pdf
- Authors: Bo, Weihao, Zhang, Shan, Sun, Yanpeng, Wu, Jingjing, Xie, Qunyi, Tan, Xiao, Chen, Kunbin, He, Wei, Li, Xiaofan, Zhao, Na, Wang, Jingdong, Li, Zechao
- Local PDF: not downloaded

## Linked summary

- [[summaries/1511 - ViLoMem - Agentic Learner with Grow-and-Refine Multimodal Semantic Memory]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]

## Abstract

MLLMs exhibit strong reasoning on isolated queries, yet they operate de novo--solving each problem
independently and often repeating the same mistakes. Existing memory-augmented agents mainly store
past trajectories for reuse. However, trajectory-based memory suffers from brevity bias, gradually
losing essential domain knowledge. More critically, even in truly multimodal problem-solving
settings, it records only a **single-modality** trace of past behavior, failing to preserve how
visual attention and logical reasoning jointly contributed to the solution. This is fundamentally
misaligned with human cognition: semantic memory is both **multimodal and integrated**, preserving
visual and abstract knowledge through coordinated but distinct representational streams. We thus
introduce **ViLoMem**, a dual-stream memory framework that constructs compact, schema-based memory.
It separately encodes visual distraction patterns and logical reasoning errors, enabling MLLMs to
learn from their successful and failed experiences. Following a grow-and-refine principle, the
system incrementally accumulates and updates multimodal semantic knowledge--preserving stable,
generalizable strategies while avoiding catastrophic forgetting. Across nine multimodal benchmarks,
**ViLoMem** consistently improves pass@1 accuracy and substantially reduces repeated visual and
logical errors. Ablations confirm the necessity of dual-stream memory with explicit
distraction-hallucination separation, demonstrating the value of error-aware multimodal memory for
lifelong and cross-domain agentic learning.

