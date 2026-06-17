---
doc_type: source
venue: CVPR 2026
paper_index: 2560
---

# 2560. TrajRAG: Retrieving Geometric-Semantic Experience for Zero-Shot Object Navigation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_TrajRAG_Retrieving_Geometric-Semantic_Experience_for_Zero-Shot_Object_Navigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_TrajRAG_Retrieving_Geometric-Semantic_Experience_for_Zero-Shot_Object_Navigation_CVPR_2026_paper.pdf
- Authors: Wang, Yiyao, Zhang, Sixian, Zhang, Keming, Song, Xinhang, Du, Songjie, Jiang, Shuqiang
- Local PDF: not downloaded

## Linked summary

- [[summaries/2560 - TrajRAG - Retrieving Geometric-Semantic Experience for Zero-Shot Object Navigation]]

## Concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Existing zero-shot Object Goal Navigation (ObjectNav) methods often exploit commonsense knowledge
from large language or vision-language models to guide navigation. However, such knowledge arises
from internet-scale text rather than embodied 3D experience, and episodic observations collected
during navigation are typically discarded, preventing the accumulation of lifelong experience.To
this end, we propose Trajectory RAG (TrajRAG), a retrieval-augmented generation framework that
enhances large-model reasoning by retrieving geometric-semantic experiences. TrajRAG incrementally
accumulates episodic observations from past navigation episodes. To structure these observations, we
propose a topological-polar (topo-polar) trajectory representation that compactly encodes spatial
layouts and semantic contexts, effectively removing redundancies in raw episodic observations. A
hierarchical chunking structure further organizes similar topo-polar trajectories into unified
summaries, enabling coarse-to-fine retrieval. During navigation, candidate frontiers generate
multiple trajectory hypotheses that query TrajRAG for similar past trajectories, guiding large-model
reasoning for waypoint selection. New experiences are continually consolidated into TrajRAG,
enabling the accumulation of lifelong navigation experience.Experiments on MP3D, HM3D-v1, and
HM3D-v2 show that TrajRAG effectively retrieves relevant geometric-semantic experiences and improves
zero-shot ObjectNav performance.

