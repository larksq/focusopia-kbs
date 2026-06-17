---
doc_type: source
venue: CVPR 2026
paper_index: 3481
---

# 3481. EgoMind: Activating Spatial Cognition through Linguistic Reasoning in MLLMs

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_EgoMind_Activating_Spatial_Cognition_through_Linguistic_Reasoning_in_MLLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_EgoMind_Activating_Spatial_Cognition_through_Linguistic_Reasoning_in_MLLMs_CVPR_2026_paper.pdf
- Authors: Chen, Zhenghao, Wang, Huiqun, Huang, Di
- Local PDF: not downloaded

## Linked summary

- [[summaries/3481 - EgoMind - Activating Spatial Cognition through Linguistic Reasoning in MLLMs]]

## Concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Abstract

Multimodal large language models (MLLMs) are increasingly being applied to spatial cognition tasks,
where they are expected to understand and interact with complex environments. Most existing works
improve spatial reasoning by introducing 3D priors or geometric supervision, which enhances
performance but incurs substantial data preparation and alignment costs. In contrast, purely 2D
approaches often struggle with multi-frame spatial reasoning due to their limited ability to capture
cross-frame spatial relationships. To address these limitations, we propose EgoMind, a
Chain-of-Thought framework that enables geometry-free spatial reasoning through Role-Play Caption,
which jointly constructs a coherent linguistic scene graph across frames, and Progressive Spatial
Analysis, which progressively reasons toward task-specific questions. With only 5K auto-generated
SFT samples and 20K RL samples, EgoMind achieves competitive results on VSI-Bench, SPAR-Bench,
SITE-Bench, and SPBench, demonstrating its effectiveness in strengthening the spatial reasoning
capabilities of MLLMs and highlighting the potential of linguistic reasoning for spatial cognition.
Code and data are released at https://github.com/Hyggge/EgoMind.

