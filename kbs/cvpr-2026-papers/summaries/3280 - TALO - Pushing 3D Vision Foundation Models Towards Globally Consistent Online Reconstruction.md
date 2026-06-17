---
doc_type: short
full_text: sources/3280 - TALO - Pushing 3D Vision Foundation Models Towards Globally Consistent Online Reconstruction.md
---

# 3280. TALO: Pushing 3D Vision Foundation Models Towards Globally Consistent Online Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** TALO: Pushing 3D Vision Foundation Models Towards Globally Consistent Online Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_TALO_Pushing_3D_Vision_Foundation_Models_Towards_Globally_Consistent_Online_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_TALO_Pushing_3D_Vision_Foundation_Models_Towards_Globally_Consistent_Online_CVPR_2026_paper.pdf

## Abstract-backed summary

3D vision foundation models have shown strong generalization in reconstructing key 3D attributes
from uncalibrated images through a single feed-forward pass. However, when deployed in online
settings such as driving scenarios, predictions are made over temporal windows, making it
non-trivial to maintain consistency across time. Recent strategies align consecutive predictions by
solving global transformation, yet our analysis reveals their fundamental limitations in assumption
validity, local alignment scope, and robustness under noisy geometry. In this work, we propose a
higher-DOF and long-term alignment framework based on Thin Plate Spline, leveraging globally
propagated control points to correct spatially varying inconsistencies. In addition, we adopt a
point-agnostic submap registration design that is inherently robust to noisy geometry predictions.
The proposed framework is fully plug-and-play, compatible with diverse 3D foundation models and
camera configurations (e.g., monocular or surround-view). Extensive experiments demonstrate that our
method consistently yields more coherent geometry and lower trajectory errors across multiple
datasets, backbone models, and camera setups, highlighting its robustness and generality. Code is
available at https://github.com/Xian-Bei/TALO.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/3280 - TALO - Pushing 3D Vision Foundation Models Towards Globally Consistent Online Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Fengyi, Zhang, Tianjun, Khosoussi, Kasra, Zhang, Zheng, Huang, Zi, Luo, Yadan

