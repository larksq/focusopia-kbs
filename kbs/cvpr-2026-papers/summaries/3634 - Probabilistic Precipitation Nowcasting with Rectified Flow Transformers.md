---
doc_type: short
full_text: sources/3634 - Probabilistic Precipitation Nowcasting with Rectified Flow Transformers.md
---

# 3634. Probabilistic Precipitation Nowcasting with Rectified Flow Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Probabilistic Precipitation Nowcasting with Rectified Flow Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Schusterbauer_Probabilistic_Precipitation_Nowcasting_with_Rectified_Flow_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Schusterbauer_Probabilistic_Precipitation_Nowcasting_with_Rectified_Flow_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate weather forecasts are essential across various domains and are safety-critical in extreme
weather conditions. Compared to simulation-based forecasting, data-driven approaches show greater
efficiency, enabling short-term, high-resolution nowcasting. In particular, diffusion models proved
effective in weather nowcasting due to their strong probabilistic foundation. However, existing
methods rely on deterministic compression to reduce the complexity of high-dimensional weather data,
limiting their ability to capture uncertainty in the decoding process. In this work, we introduce
FREUD, a FRame-wise Encoder and United Decoder model based on rectified flow transformers for
efficient compression of spatio-temporal weather data. Frame-wise encoding enables continuous
forecast updates, while the unified video decoder ensures temporal consistency. Our
uncertainty-preserving first stage allows us to capture aleatoric uncertainty through ensembling,
which is particularly beneficial for extreme weather events with high decoding variability. We
achieve state-of-the-art performance in precipitation nowcasting with a compact latent-space
rectified flow transformer on the SEVIR benchmark and show further performance gains by model and
test-time scaling.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/3634 - Probabilistic Precipitation Nowcasting with Rectified Flow Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Schusterbauer, Johannes, Wiese, Jannik, Stracke, Nick, Phan, Timy, Ommer, Björn

