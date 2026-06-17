---
doc_type: short
full_text: sources/4026 - SpatialTree - How Spatial Intelligence Branches Out in MLLMs.md
---

# 4026. SpatialTree: How Spatial Intelligence Branches Out in MLLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** SpatialTree: How Spatial Intelligence Branches Out in MLLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiao_SpatialTree_How_Spatial_Intelligence_Branches_Out_in_MLLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiao_SpatialTree_How_Spatial_Intelligence_Branches_Out_in_MLLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Cognitive science suggests that spatial ability develops progressively--from perception to reasoning
and interaction. Yet in multimodal LLMs (MLLMs), this hierarchy remains poorly understood, as most
studies focus on a narrow set of tasks. We introduce SpatialTree, a cognitive-science-inspired
hierarchy that organizes spatial abilities into four levels: low-level perception (L1), mental
mapping (L2), simulation (L3), and agentic competence (L4). Based on this taxonomy, we construct the
first capability-centric hierarchical benchmark, thoroughly evaluating mainstream MLLMs across 27
sub-abilities. The evaluation results reveal a clear structure: L1 skills are largely orthogonal,
whereas higher-level skills are strongly correlated, indicating increasing interdependency. Through
targeted supervised fine-tuning, we uncover a surprising transfer dynamic--negative transfer within
L1, but strong cross-level transfer from low- to high-level abilities with notable synergy. Finally,
we explore how to improve the entire hierarchy. We find that naive RL that encourages extensive
"thinking" is unreliable: it helps complex reasoning but hurts intuitive perception. We propose a
simple auto-think strategy that suppresses unnecessary deliberation, enabling RL to consistently
improve performance across all levels. By building SpatialTree, we provide a proof-of-concept
framework for understanding and systematically scaling spatial abilities in MLLMs.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/spatial-intelligence|Spatial Intelligence]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/4026 - SpatialTree - How Spatial Intelligence Branches Out in MLLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiao, Yuxi, Li, Longfei, Yan, Shen, Liu, Xinhang, Peng, Sida, Wei, Yunchao, Zhou, Xiaowei, Kang, Bingyi

