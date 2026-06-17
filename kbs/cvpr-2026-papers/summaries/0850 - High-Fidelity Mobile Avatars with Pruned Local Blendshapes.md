---
doc_type: short
full_text: sources/0850 - High-Fidelity Mobile Avatars with Pruned Local Blendshapes.md
---

# 0850. High-Fidelity Mobile Avatars with Pruned Local Blendshapes

**Source type:** CVPR 2026 accepted paper
**Paper title:** High-Fidelity Mobile Avatars with Pruned Local Blendshapes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhan_High-Fidelity_Mobile_Avatars_with_Pruned_Local_Blendshapes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhan_High-Fidelity_Mobile_Avatars_with_Pruned_Local_Blendshapes_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose a method to reconstruct high-fidelity human avatars from multi-view video that can run on
mobile devices. Many works can model high-quality Gaussian-based full-body avatars from multi-view
video. However, these methods require heavy computation to obtain pose-dependent appearance, making
deployment on mobile devices very difficult. Recent methods distill from pretrained models and model
pose-dependent nonlinear Gaussian attributes by linearly combining global pose features with
blendshapes. Although they can run on mobile devices, they suffer some loss of detail. We observe
that nearby Gaussians are often highly correlated within a local region of the body, and can be
linearly modeled with less error. Therefore, we use local linear blendshapes in small body parts to
capture global nonlinear changes of Gaussian attributes. To further reduce computation and model
size, we propose to remove blendshapes for Gaussians whose attributes change little, yielding a
minimal blendshape representation. Our method is an end-to-end training method without a pretrained
model. To make it run on multiple devices, we implement our method using WebGPU. Experiments show
that our method can render high-quality human avatars with better details, and can reach 120 FPS at
2K resolution on mobile devices.

## Key concepts

- [[concepts/3d-human-avatars|3D Human Avatars]]
- [[concepts/human-avatars|Human Avatars]]

## Source note

- [[sources/0850 - High-Fidelity Mobile Avatars with Pruned Local Blendshapes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhan, Youyi, Wang, He, Shao, Tianjia, Zhou, Kun

