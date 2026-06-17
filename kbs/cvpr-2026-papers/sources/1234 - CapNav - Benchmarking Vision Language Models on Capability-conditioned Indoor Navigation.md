---
doc_type: source
venue: CVPR 2026
paper_index: 1234
---

# 1234. CapNav: Benchmarking Vision Language Models on Capability-conditioned Indoor Navigation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Su_CapNav_Benchmarking_Vision_Language_Models_on_Capability-conditioned_Indoor_Navigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Su_CapNav_Benchmarking_Vision_Language_Models_on_Capability-conditioned_Indoor_Navigation_CVPR_2026_paper.pdf
- Authors: Su, Xia, Chen, Ruiqi, Liu, Benlin, Ma, Jingwei, Di, Zonglin, Krishna, Ranjay, Froehlich, Jon
- Local PDF: not downloaded

## Linked summary

- [[summaries/1234 - CapNav - Benchmarking Vision Language Models on Capability-conditioned Indoor Navigation]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-navigation|Vision-Language Navigation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Vision-Language Models (VLMs) have shown remarkable progress in Vision-Language Navigation (VLN),
offering new possibilities for navigation decision-making that could benefit both robotic platforms
and human users. However, real-world navigation is inherently conditioned by the agent's mobility
constraints. For example, a sweeping robot cannot traverse stairs, while a quadruped can. We
introduce Capability-Conditioned Navigation (CapNav), a benchmark designed to evaluate how well VLMs
can navigate complex indoor spaces given an agent's specific physical and operational capabilities.
CapNav defines five representative human and robot agents, each described with physical dimensions,
mobility capabilities, and environmental interaction abilities. CapNav provides 45 real-world indoor
scenes, 473 navigation tasks, and 2365 QA pairs to test if VLMs can traverse indoor environments
based on agent capabilities. We evaluate 13 modern VLMs and find that current VLM's navigation
performance drops sharply as mobility constraints tighten, and that even state-of-the-art models
struggle with obstacle types that require reasoning on spatial dimensions. We conclude by discussing
the implications for capability-aware navigation and the opportunities for advancing embodied
spatial reasoning in future VLMs. The benchmark is available at
https://makeabilitylab.github.io/CapNav/

