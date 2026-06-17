---
doc_type: short
full_text: sources/0187 - RI-Mamba - Rotation-Invariant Mamba for Robust Text-to-Shape Retrieval.md
---

# 0187. RI-Mamba: Rotation-Invariant Mamba for Robust Text-to-Shape Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** RI-Mamba: Rotation-Invariant Mamba for Robust Text-to-Shape Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nguyen_RI-Mamba_Rotation-Invariant_Mamba_for_Robust_Text-to-Shape_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nguyen_RI-Mamba_Rotation-Invariant_Mamba_for_Robust_Text-to-Shape_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

3D assets have rapidly expanded in quantity and diversity due to the growing popularity of virtual
reality and gaming. As a result, text-to-shape retrieval has become essential in facilitating
intuitive search within large repositories. However, existing methods require canonical poses and
support few object categories, limiting their real-world applicability where objects can belong to
diverse classes and appear in random orientations. To address this challenge, we propose RI-Mamba,
the first rotation-invariant state-space model for point clouds. RI-Mamba defines global and local
reference frames to disentangle pose from geometry and uses Hilbert sorting to construct token
sequences with meaningful geometric structure while maintaining rotation invariance. We further
introduce a novel strategy to compute orientational embeddings and reintegrate them via feature-wise
linear modulation, effectively recovering spatial context and enhancing model expressiveness. Our
strategy is inherently compatible with state-space models and operates in linear time. To scale up
retrieval, we adopt cross-modal contrastive learning with automated triplet generation, allowing
training on diverse datasets without manual annotation. Extensive experiments demonstrate RI-Mamba's
superior representational capacity and robustness, achieving state-of-the-art performance on the
OmniObject3D benchmark across more than 200 object categories under arbitrary orientations. The
project page is available at ndkhanh360.github.io/project-rimamba.

## Key concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/0187 - RI-Mamba - Rotation-Invariant Mamba for Robust Text-to-Shape Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nguyen, Khanh, de Silva Edirimuni, Dasith, Hassan, Ghulam Mubashar, Mian, Ajmal

