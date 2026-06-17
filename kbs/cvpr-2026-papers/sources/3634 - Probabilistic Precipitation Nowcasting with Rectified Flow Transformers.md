---
doc_type: source
venue: CVPR 2026
paper_index: 3634
---

# 3634. Probabilistic Precipitation Nowcasting with Rectified Flow Transformers

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Schusterbauer_Probabilistic_Precipitation_Nowcasting_with_Rectified_Flow_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Schusterbauer_Probabilistic_Precipitation_Nowcasting_with_Rectified_Flow_Transformers_CVPR_2026_paper.pdf
- Authors: Schusterbauer, Johannes, Wiese, Jannik, Stracke, Nick, Phan, Timy, Ommer, Björn
- Local PDF: not downloaded

## Linked summary

- [[summaries/3634 - Probabilistic Precipitation Nowcasting with Rectified Flow Transformers]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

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

