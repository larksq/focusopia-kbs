---
doc_type: short
full_text: sources/3116 - S$^2$-MLLM - Boosting Spatial Reasoning Capability of MLLMs for 3D Visual Grounding with Structural Guidance.md
---

# 3116. S$^2$-MLLM: Boosting Spatial Reasoning Capability of MLLMs for 3D Visual Grounding with Structural Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** S$^2$-MLLM: Boosting Spatial Reasoning Capability of MLLMs for 3D Visual Grounding with Structural Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_S2-MLLM_Boosting_Spatial_Reasoning_Capability_of_MLLMs_for_3D_Visual_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_S2-MLLM_Boosting_Spatial_Reasoning_Capability_of_MLLMs_for_3D_Visual_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Visual Grounding (3DVG) focuses on locating objects in 3D scenes based on natural language
descriptions, serving as a fundamental task for embodied AI and robotics. Recent advances in
Multi-modal Large Language Models (MLLMs) have motivated research into extending them to 3DVG.
However, MLLMs primarily process 2D visual inputs and struggle with understanding 3D spatial
structure of scenes solely from these limited perspectives. Existing methods mainly utilize
viewpoint-dependent rendering of reconstructed point clouds to provide explicit structural guidance
for MLLMs in 3DVG tasks, leading to inefficiency and limited spatial reasoning. To address this
issue, we propose S^2-MLLM, an efficient framework that enhances spatial reasoning in MLLMs through
implicit spatial reasoning. We introduce a spatial guidance strategy that leverages the structure
awareness of feed-forward 3D reconstruction. By acquiring 3D structural understanding during
training, our model can implicitly reason about 3D scenes without relying on inefficient point cloud
reconstruction. Moreover, we propose a structure-enhanced module (SE), which first employs
intra-view and inter-view attention mechanisms to capture dependencies within views and
correspondences across views. The module further integrates multi-level position encoding to
associate visual representations with spatial positions and viewpoint information, enabling more
accurate structural understanding. Extensive experiments demonstrate that S^2-MLLM unifies superior
performance, generalization, and efficiency, achieving significant performance over existing methods
across the ScanRefer, Nr3D, and Sr3D datasets. Code will be available upon acceptance.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/3116 - S$^2$-MLLM - Boosting Spatial Reasoning Capability of MLLMs for 3D Visual Grounding with Structural Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Beining, Zhu, Siting, Jin, Zhao, Li, Junxian, Wang, Hesheng

