---
doc_type: short
full_text: sources/0174 - OnlinePG - Online Open-Vocabulary Panoptic Mapping with 3D Gaussian Splatting.md
---

# 0174. OnlinePG: Online Open-Vocabulary Panoptic Mapping with 3D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** OnlinePG: Online Open-Vocabulary Panoptic Mapping with 3D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhai_OnlinePG_Online_Open-Vocabulary_Panoptic_Mapping_with_3D_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhai_OnlinePG_Online_Open-Vocabulary_Panoptic_Mapping_with_3D_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-vocabulary scene understanding with online panoptic mapping is essential for embodied
applications to perceive and interact with environments. However, existing methods are predominantly
offline or lack instance-level understanding, limiting their applicability to real-world robotic
tasks. In this paper, we propose OnlinePG, a novel and effective system that integrates geometric
reconstruction and open-vocabulary perception using 3D Gaussian Splatting in an online setting.
Technically, to achieve online panoptic mapping, we employ an efficient local-to-global paradigm
with a sliding window. To build local consistency map, we construct a 3D segment clustering graph
that jointly leverages geometric and semantic cues, fusing inconsistent segments within sliding
window into complete instances. Subsequently, to update the global map, we construct explicit
spatial attribute grids for the local 3D Gaussian map and fuse them into the global map via robust
bidirectional bipartite 3D Gaussian instance matching. Finally, we utilize the fused VLM features
inside the 3D spatial attribute grids to achieve open-vocabulary scene understanding. Extensive
experiments on widely used datasets demonstrate that our method achieves better performance among
online approaches, while maintaining real-time efficiency.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Source note

- [[sources/0174 - OnlinePG - Online Open-Vocabulary Panoptic Mapping with 3D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhai, Hongjia, Zhang, Qi, Pan, Xiaokun, Zhang, Xiyu, Dong, Yitong, Zhang, Huaqi, Xu, Dan, Zhang, Guofeng

