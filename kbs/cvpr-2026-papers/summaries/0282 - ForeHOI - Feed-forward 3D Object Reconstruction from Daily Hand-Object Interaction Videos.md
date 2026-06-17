---
doc_type: short
full_text: sources/0282 - ForeHOI - Feed-forward 3D Object Reconstruction from Daily Hand-Object Interaction Videos.md
---

# 0282. ForeHOI: Feed-forward 3D Object Reconstruction from Daily Hand-Object Interaction Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** ForeHOI: Feed-forward 3D Object Reconstruction from Daily Hand-Object Interaction Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_ForeHOI_Feed-forward_3D_Object_Reconstruction_from_Daily_Hand-Object_Interaction_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_ForeHOI_Feed-forward_3D_Object_Reconstruction_from_Daily_Hand-Object_Interaction_Videos_CVPR_2026_paper.pdf

## Abstract-backed summary

The ubiquity of monocular videos capturing daily hand-object interactions presents a valuable
resource for embodied intelligence. While 3D hand reconstruction from in-the-wild videos has seen
significant progress, reconstructing the involved objects remains challenging due to severe
occlusions and the complex, coupled motion of the camera, hands, and object. In this paper, we
introduce ForeHOI, a novel feed-forward model that directly reconstructs 3D object geometry from
monocular hand-object interaction videos within one minute of inference time, eliminating the need
for any pre-processing steps. Our key insight is that, the joint prediction of 2D mask inpainting
and 3D shape completion in a feed-forward framework can effectively address the problem of severe
occlusion in monocular hand-held object videos, thereby achieving results that outperform the
performance of optimization-based methods. The information exchanges between the 2D and 3D shape
completion boosts the overall reconstruction quality, enabling the framework to effectively handle
severe hand-object occlusion. Furthermore, to support the training of our model, we contribute the
first large-scale, high-fidelity synthetic dataset of hand-object interactions with comprehensive
annotations. Extensive experiments demonstrate that ForeHOI achieves state-of-the-art performance in
object reconstruction, significantly outperforming previous methods with around a 100x speedup. Code
and data are available at: https://github.com/Tao-11-chen/ForeHOI.

## Key concepts

- [[concepts/3d-hand-modeling|3D Hand Modeling]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]

## Source note

- [[sources/0282 - ForeHOI - Feed-forward 3D Object Reconstruction from Daily Hand-Object Interaction Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Yuantao, Chang, Jiahao, Ye, Chongjie, Zhang, Chaoran, Fang, Zhaojie, Li, Chenghong, Han, Xiaoguang

