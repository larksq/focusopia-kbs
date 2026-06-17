---
doc_type: short
full_text: sources/3099 - LDP-Slicing - Local Differential Privacy for Images via Randomized Bit-Plane Slicing.md
---

# 3099. LDP-Slicing: Local Differential Privacy for Images via Randomized Bit-Plane Slicing

**Source type:** CVPR 2026 accepted paper
**Paper title:** LDP-Slicing: Local Differential Privacy for Images via Randomized Bit-Plane Slicing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cao_LDP-Slicing_Local_Differential_Privacy_for_Images_via_Randomized_Bit-Plane_Slicing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cao_LDP-Slicing_Local_Differential_Privacy_for_Images_via_Randomized_Bit-Plane_Slicing_CVPR_2026_paper.pdf

## Abstract-backed summary

Local Differential Privacy (LDP) is the gold standard trust model for privacy-preserving machine
learning by guaranteeing privacy at the data source. However, its application to image data has long
been considered impractical due to the high dimensionality of pixel space. Canonical LDP mechanisms
are designed for low-dimensional data, resulting in severe utility degradation when applied to
high-dimensional pixel spaces. This paper demonstrates that this utility loss is not inherent to
LDP, but from its application to an inappropriate data representation. We introduce LDP-Slicing, a
lightweight, training-free framework that resolves this domain mismatch. Our key insight is to
decompose pixel values into a sequence of binary bit-planes. This transformation allows us to apply
the LDP mechanism directly to the bit-level representation. To further strengthen privacy and
preserve utility, we integrate a perceptual obfuscation module that mitigates human-perceivable
leakage and an optimization-based privacy budget allocation strategy. This pipeline satisfies
rigorous pixel-level \varepsilon-LDP while producing images that retain high utility for downstream
tasks. Extensive experiments on face recognition and image classification demonstrate that
LDP-Slicing outperforms existing DP/LDP baselines under comparable privacy budgets, with negligible
computational overhead.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/3099 - LDP-Slicing - Local Differential Privacy for Images via Randomized Bit-Plane Slicing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cao, Yuanming, Li, Chengqi, He, Wenbo

