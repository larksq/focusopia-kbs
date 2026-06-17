---
doc_type: source
venue: CVPR 2026
paper_index: 3869
---

# 3869. Dynamic-Static Decomposition for Novel View Synthesis of Dynamic Scenes with Spiking Neurons

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dai_Dynamic-Static_Decomposition_for_Novel_View_Synthesis_of_Dynamic_Scenes_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dai_Dynamic-Static_Decomposition_for_Novel_View_Synthesis_of_Dynamic_Scenes_with_CVPR_2026_paper.pdf
- Authors: Dai, Lingyun, Chen, Zehao, Liu, Yan, Gu, Shi, Lin, Peng, Ma, De, Tang, Huajin, Zheng, Qian, Pan, Gang
- Local PDF: not downloaded

## Linked summary

- [[summaries/3869 - Dynamic-Static Decomposition for Novel View Synthesis of Dynamic Scenes with Spiking Neurons]]

## Concepts

- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Abstract

Novel view synthesis for dynamic scenes remains challenging due to complex motion variations. Recent
methods represent dynamic and static regions with separate Gaussians to improve efficiency and
accuracy, but inaccurate assignment of static and dynamic Gaussian primitives still limits
performance. We identify two key issues, namely inaccurate mask priors and improper tag
representations, which lead to boundary artifacts, loss of fine-grained motion details, and
overfitting on input views, resulting in degraded side-view synthesis. To address these problems, we
propose a spatio-temporally fine-grained mask field and a discontinuous dynamic-static tagging field
to achieve accurate assignment of dynamic and static Gaussian primitives, enabling high-quality
novel view synthesis, especially in fine-grained motions, motion boundary regions, and side
viewpoints. Experiments show that our method achieves state-of-the-art rendering quality and
real-time performance.

