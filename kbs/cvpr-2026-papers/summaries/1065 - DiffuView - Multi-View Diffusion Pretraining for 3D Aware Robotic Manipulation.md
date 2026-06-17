---
doc_type: short
full_text: sources/1065 - DiffuView - Multi-View Diffusion Pretraining for 3D Aware Robotic Manipulation.md
---

# 1065. DiffuView: Multi-View Diffusion Pretraining for 3D Aware Robotic Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** DiffuView: Multi-View Diffusion Pretraining for 3D Aware Robotic Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_DiffuView_Multi-View_Diffusion_Pretraining_for_3D_Aware_Robotic_Manipulation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_DiffuView_Multi-View_Diffusion_Pretraining_for_3D_Aware_Robotic_Manipulation_CVPR_2026_paper.pdf

## Abstract-backed summary

Robotic manipulation from visual observations remains challenging due to the lack of 3D consistent
representations that can generalize across diverse viewpoints and sensor configurations. Existing
approaches often rely on masked autoencoders or neural scene representations, which fail to capture
cross view correspondences. Crucially, while multi-view diffusion models have recently shown
tremendous success in 3D aware generative synthesis, their powerful representations offer a
promising direction for achieving viewpoint robust visuomotor control. In this paper, we introduce
DiffuView, a novel framework that learns unified 3D aware representations through multi-view
diffusion pretraining and deploys them for imitation learning. Specifically, DiffuView models the
conditional generation of target views given source observations within a diffusion framework,
enabling the network to implicitly recover scene geometry and enforce view consistency. The
pretrained diffusion network is then utilized as a powerful visual backbone for an action policy,
allowing robust control under varying viewpoints and visual conditions. We evaluate DiffuView on two
challenging benchmarks, MetaWorld and Libero. Extensive experiments in both simulation and realworld
scenarios demonstrate that DiffuView achieves superior generalization, improving success rates under
viewpoint shifts by nearly 20% compared with existing methods.

## Key concepts

- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/1065 - DiffuView - Multi-View Diffusion Pretraining for 3D Aware Robotic Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Kaizhao, Niu, Tian, Liu, Tianyu, Guo, Chenen, Xu, Zijun, Hu, Qingda, Ding, Wenchao

