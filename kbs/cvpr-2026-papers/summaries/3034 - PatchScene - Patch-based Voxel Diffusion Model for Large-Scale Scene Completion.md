---
doc_type: short
full_text: sources/3034 - PatchScene - Patch-based Voxel Diffusion Model for Large-Scale Scene Completion.md
---

# 3034. PatchScene: Patch-based Voxel Diffusion Model for Large-Scale Scene Completion

**Source type:** CVPR 2026 accepted paper
**Paper title:** PatchScene: Patch-based Voxel Diffusion Model for Large-Scale Scene Completion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_PatchScene_Patch-based_Voxel_Diffusion_Model_for_Large-Scale_Scene_Completion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_PatchScene_Patch-based_Voxel_Diffusion_Model_for_Large-Scale_Scene_Completion_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose PatchScene, a novel diffusion-based framework for large-scale LiDAR scene completion.
Unlike existing methods that rely on global latent representations or dense voxel grids, PatchScene
adopts a patch-based voxel diffusion paradigm that explicitly generates fine-grained geometry within
localized 3D regions. To ensure coherent reconstruction at both spatial and temporal scales, we
introduce a confidence-guided spatio-temporal fusion mechanism that integrates overlapping patches
and adjacent frames in a unified generative process. Furthermore, we design an Annular-Flow
diffusion strategy that leverages the radial density pattern of LiDAR scans to progressively
propagate high-fidelity information from near-range to far-range regions, enabling spatially
unbounded scene completion. Extensive experiments on the SemanticKITTI benchmark demonstrate that
PatchScene achieves state-of-the-art performance across all standard metrics, surpassing previous
approaches in both geometric accuracy and temporal consistency. Remarkably, the model trained on 20
m LiDAR ranges generalizes effectively to 50 m scenes without retraining, highlighting its strong
scalability and generalization capability for real-world autonomous driving applications.

## Key concepts

- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/diffusion-models|Diffusion Models]]

## Source note

- [[sources/3034 - PatchScene - Patch-based Voxel Diffusion Model for Large-Scale Scene Completion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Qingdong, Zhu, Jiajun, Zhu, Shilin, He, Xinjing, Lu, Chao, Wang, Huanran, Zhang, Jiyao

