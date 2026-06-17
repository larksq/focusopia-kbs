---
doc_type: short
full_text: sources/3442 - Spatio-Temporal Conditional Denoising Transformer for Modality-Missing RGBT Tracking.md
---

# 3442. Spatio-Temporal Conditional Denoising Transformer for Modality-Missing RGBT Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** Spatio-Temporal Conditional Denoising Transformer for Modality-Missing RGBT Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_Spatio-Temporal_Conditional_Denoising_Transformer_for_Modality-Missing_RGBT_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_Spatio-Temporal_Conditional_Denoising_Transformer_for_Modality-Missing_RGBT_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

Missing modalities in RGBT tracking often lead to incomplete and unstable multimodal feature
representations that greatly degrade the performance. Existing methods typically attempt to recover
missing modalities from available ones, but the quality of data generated in challenging scenarios
might be unsatisfactory. In addition, current approaches exhibit limited flexibility in processing
both missing and complete data. To overcome these limitations, we propose a Spatio-temporal
Conditional Denoising Transformer (SCDT), which integrates the spatial cues and the temporal context
to adaptively perform information reconstruction of missing modalities and feature enhancement of
weak modalities in a unified framework, for robust modality-missing RGBT tracking. In particular,
SCDT leverages the short-term temporal cues from recent historical frames to capture the
fine-grained temporal correlations and the long-term temporal cues encoding modality evolution to
capture the global context. By jointly exploiting long short-term temporal contexts as the
conditions, SCDT progressively guides noisy features of available modalities to learn reliable and
temporally consistent multimodal representations. Furthermore, SCDT introduces a noise-modulated
adaptation mechanism that dynamically adjusts its behavior according to the modal availability,
enabling a single framework to unify feature learning under both modality-missing and complete
scenarios without changing the architecture or parameters. Extensive experiments on three public
benchmark datasets demonstrate that our method consistently outperforms state-of-the-art methods.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Source note

- [[sources/3442 - Spatio-Temporal Conditional Denoising Transformer for Modality-Missing RGBT Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Andong, Zha, Ziyi, Jin, Jiandong, Li, Shihao, Li, Chenglong, Tang, Jin, Luo, Bin

