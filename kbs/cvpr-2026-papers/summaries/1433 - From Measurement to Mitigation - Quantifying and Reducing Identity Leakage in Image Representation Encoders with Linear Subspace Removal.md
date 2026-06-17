---
doc_type: short
full_text: sources/1433 - From Measurement to Mitigation - Quantifying and Reducing Identity Leakage in Image Representation Encoders with Linear Subspace Removal.md
---

# 1433. From Measurement to Mitigation: Quantifying and Reducing Identity Leakage in Image Representation Encoders with Linear Subspace Removal

**Source type:** CVPR 2026 accepted paper
**Paper title:** From Measurement to Mitigation: Quantifying and Reducing Identity Leakage in Image Representation Encoders with Linear Subspace Removal
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/George_From_Measurement_to_Mitigation_Quantifying_and_Reducing_Identity_Leakage_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/George_From_Measurement_to_Mitigation_Quantifying_and_Reducing_Identity_Leakage_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Frozen visual embeddings (e.g., CLIP, DINOv2/v3, SSCD) power retrieval and integrity systems, yet
their use on face-containing data is constrained by unmeasured identity leakage and a lack of
deployable mitigations. We take an attacker-aware view and contribute: (i) a benchmark of visual
embeddings that reports open-set verification at low false-accept rates, a calibrated
diffusion-based template inversion check, and face-context attribution with equal-area
perturbations; and (ii) propose a one-shot linear projector that removes an estimated identity
subspace while preserving the complementary space needed for utility, which for brevity we denote as
the identity sanitization projection ISP. Across CelebA-20 and VGGFace2, we show that these encoders
are robust under open-set linear probes, with CLIP exhibiting relatively higher leakage than
DINOv2/v3 and SSCD, robust to template inversion, and are context-dominant. In addition, we show
that ISP drives linear access to near-chance while retaining high non-biometric utility, and
transfers across datasets with minor degradation. Our results establish the first
attacker-calibrated facial privacy audit of non-FR encoders and demonstrate that linear subspace
removal achieves strong privacy guarantees while preserving utility for visual search and retrieval.

## Key concepts

- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/privacy-preserving-vision|Privacy-Preserving Vision]]

## Source note

- [[sources/1433 - From Measurement to Mitigation - Quantifying and Reducing Identity Leakage in Image Representation Encoders with Linear Subspace Removal]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: George, Daniel, Yeh, Charles, Lee, Daniel, Zhang, Yifei

