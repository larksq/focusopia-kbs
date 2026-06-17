---
doc_type: short
full_text: sources/2750 - Evidential Neural Radiance Fields.md
---

# 2750. Evidential Neural Radiance Fields

**Source type:** CVPR 2026 accepted paper
**Paper title:** Evidential Neural Radiance Fields
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Duan_Evidential_Neural_Radiance_Fields_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Duan_Evidential_Neural_Radiance_Fields_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding sources of uncertainty is fundamental to trustworthy three-dimensional scene modeling.
While recent advances in neural radiance fields (NeRFs) achieve impressive accuracy in scene
reconstruction and novel view synthesis, the lack of uncertainty estimation significantly limits
their deployment in safety-critical settings. Existing uncertainty quantification methods for NeRFs
fail to separately capture both aleatoric and epistemic uncertainties. Among those that do quantify
one or the other, many of them either compromise rendering quality or incur significant
computational overhead to obtain uncertainty estimates. To address these issues, we introduce
Evidential Neural Radiance Fields, a probabilistic approach that seamlessly integrates with the NeRF
rendering process, enabling direct quantification of both aleatoric and epistemic uncertainties from
a single forward pass. We compare multiple uncertainty quantification methods on three standardized
benchmarks, where our approach demonstrates state-of-the-art scene reconstruction fidelity and
uncertainty estimation quality. Code is available at https://github.com/KerryDRX/EvidentialNeRF.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/2750 - Evidential Neural Radiance Fields]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Duan, Ruxiao, Wong, Alex

