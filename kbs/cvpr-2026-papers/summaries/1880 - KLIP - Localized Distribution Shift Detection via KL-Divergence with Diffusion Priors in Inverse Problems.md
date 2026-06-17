---
doc_type: short
full_text: sources/1880 - KLIP - Localized Distribution Shift Detection via KL-Divergence with Diffusion Priors in Inverse Problems.md
---

# 1880. KLIP: Localized Distribution Shift Detection via KL-Divergence with Diffusion Priors in Inverse Problems

**Source type:** CVPR 2026 accepted paper
**Paper title:** KLIP: Localized Distribution Shift Detection via KL-Divergence with Diffusion Priors in Inverse Problems
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kheirandish_KLIP_Localized_Distribution_Shift_Detection_via_KL-Divergence_with_Diffusion_Priors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kheirandish_KLIP_Localized_Distribution_Shift_Detection_via_KL-Divergence_with_Diffusion_Priors_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models have shown promising performance as data-driven priors for computational imaging,
as well as some capacity to detect out-of-distribution (OOD) images. However, existing approaches to
OOD detection often require some knowledge of the shifted distribution, fail to detect subtle or
localized distribution shifts, and operate on full images, rather than the indirect measurements
available in inverse problems. We propose an OOD detection metric based on the Kullback-Leibler
divergence between the diffusion prior and the posterior distribution, that (i) does not require any
calibration data or knowledge of the shifted distribution, and (ii) can detect whole images as OOD
as well as localize OOD patches within an image. Experimentally, we show that this metric can detect
subtle yet semantically meaningful distribution shifts, such as the shift from healthy liver CT
scans to those with tumors, and generalizes across different types of diffusion models, datasets,
and inverse problems.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1880 - KLIP - Localized Distribution Shift Detection via KL-Divergence with Diffusion Priors in Inverse Problems]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kheirandish, Alireza, Hong, Jihoon, Fridovich-Keil, Sara

