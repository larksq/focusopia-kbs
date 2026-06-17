---
doc_type: short
full_text: sources/3987 - Splat-Based Metal Artifact Reduction in Cone-Beam CT via Compact Attenuation Modeling.md
---

# 3987. Splat-Based Metal Artifact Reduction in Cone-Beam CT via Compact Attenuation Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Splat-Based Metal Artifact Reduction in Cone-Beam CT via Compact Attenuation Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_Splat-Based_Metal_Artifact_Reduction_in_Cone-Beam_CT_via_Compact_Attenuation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_Splat-Based_Metal_Artifact_Reduction_in_Cone-Beam_CT_via_Compact_Attenuation_CVPR_2026_paper.pdf

## Abstract-backed summary

X-ray computed tomography (CT) suffers from severe metal artifacts when high-attenuation objects
such as dental fillings or orthopedic implants are present. These artifacts originate from the
polychromatic nature of X-rays, where attenuation varies strongly with photon energy and material
composition, breaking the monochromatic assumption used by conventional reconstruction algorithms.
Recent neural rendering approaches attempt to address this mismatch through differentiable
polychromatic projection models, but they still struggle with smoothness bias, loss of fine
structures, and prohibitive computation when extended to large-scale cone-beam CT. We introduce a
splat-based metal artifact reduction framework that incorporates a physically grounded polychromatic
forward model into a continuous Gaussian representation for cone-beam CT. Each Gaussian encodes the
energy-dependent attenuation of the underlying material using a compact material parameterization,
which enables efficient joint optimization of geometric and material properties without relying on a
metal mask. This compact attenuation formulation captures the essential variation across biological
tissues and metallic implants, allowing our model to explain metal-induced nonlinearity while
preserving high-frequency structure. Experiments on simulated and real cone-beam CT scans show that
our method converges significantly faster and suppresses metal artifacts more effectively than
existing reconstruction and neural field-based approaches.

## Key concepts

- [[concepts/medical-imaging|Medical Imaging]]

## Source note

- [[sources/3987 - Splat-Based Metal Artifact Reduction in Cone-Beam CT via Compact Attenuation Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choi, Kiseok, Cho, Jaemin, Kim, Inchul, Kim, Min H.

