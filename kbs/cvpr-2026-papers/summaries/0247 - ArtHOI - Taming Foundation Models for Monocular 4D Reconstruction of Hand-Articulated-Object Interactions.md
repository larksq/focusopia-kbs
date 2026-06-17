---
doc_type: short
full_text: sources/0247 - ArtHOI - Taming Foundation Models for Monocular 4D Reconstruction of Hand-Articulated-Object Interactions.md
---

# 0247. ArtHOI: Taming Foundation Models for Monocular 4D Reconstruction of Hand-Articulated-Object Interactions

**Source type:** CVPR 2026 accepted paper
**Paper title:** ArtHOI: Taming Foundation Models for Monocular 4D Reconstruction of Hand-Articulated-Object Interactions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_ArtHOI_Taming_Foundation_Models_for_Monocular_4D_Reconstruction_of_Hand-Articulated-Object_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_ArtHOI_Taming_Foundation_Models_for_Monocular_4D_Reconstruction_of_Hand-Articulated-Object_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing hand-object interactions (HOI) methods are largely limited to rigid objects, while 4D
reconstruction methods of articulated objects generally require pre-scanning the object or even
multi-view videos. It remains an unexplored but significant challenge to reconstruct 4D
human-articulated-object interactions from a single monocular RGB video. Fortunately, recent
advancements in foundation models present a new opportunity to address this highly ill-posed
problem. To this end, we introduce ArtHOI, an optimization-based framework that integrates and
refines priors from multiple foundation models. Our key contribution is a suite of novel
methodologies designed to resolve the inherent inaccuracies and physical unreality of these priors.
In particular, we introduce an Adaptive Sampling Refinement (ASR) method to optimize object's metric
scale and pose for grounding its normalized mesh in world space. Furthermore, we propose a
Multimodal Large Language Model (MLLM) guided hand-object alignment method, utilizing contact
reasoning information as constraints of hand-object mesh composition optimization. To facilitate a
comprehensive evaluation, we also contribute two new datasets, ArtHOI-RGBD and ArtHOI-Wild.
Extensive experiments validate the robustness and effectiveness of our ArtHOI across diverse objects
and interactions. Project: https://arthoi-reconstruction.github.io.

## Key concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/0247 - ArtHOI - Taming Foundation Models for Monocular 4D Reconstruction of Hand-Articulated-Object Interactions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zikai, Zhang, Zhilu, Wang, Yiqing, Li, Hui, Zuo, Wangmeng

