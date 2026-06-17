---
doc_type: short
full_text: sources/1904 - D2Cache - Second-Order Delta Caching for Higher Video Diffusion Acceleration.md
---

# 1904. D2Cache: Second-Order Delta Caching for Higher Video Diffusion Acceleration

**Source type:** CVPR 2026 accepted paper
**Paper title:** D2Cache: Second-Order Delta Caching for Higher Video Diffusion Acceleration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_D2Cache_Second-Order_Delta_Caching_for_Higher_Video_Diffusion_Acceleration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_D2Cache_Second-Order_Delta_Caching_for_Higher_Video_Diffusion_Acceleration_CVPR_2026_paper.pdf

## Abstract-backed summary

Video diffusion models achieve impressive visual fidelity but remain computationally prohibitive for
real-time or interactive generation due to their sequential denoising process. Recent caching
methods accelerate inference by reusing outputs across timesteps, typically estimating each new
output from the first-order residual, which is the difference between adjacent model predictions.To
mitigate the accumulated error in caching methods, we propose D2Cache, a training-free method that
leverages the smoothness of second-order residual delta, which is temporal differences between
consecutive first-order residuals, to predict future timesteps more accurately. We theoretically
show that this second-order correction improves prediction accuracy and effectively suppresses
cumulative errors. Moreover, D2Cache adaptively scales second-order deltas using error estimates
derived from timestep embeddings, maintaining accuracy across varying cache intervals.Empirically,
D2Cache outperforms the state-of-the-art TeaCache across four video diffusion models (Latte,
Open-Sora, LTX-video, and Wan2.1) at comparable acceleration rates, showing even larger gains under
higher acceleration settings.

## Key concepts

- [[concepts/diffusion-model-acceleration|Diffusion Model Acceleration]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-sampling-acceleration|Diffusion Sampling Acceleration]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/1904 - D2Cache - Second-Order Delta Caching for Higher Video Diffusion Acceleration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Enhuai, Wang, Yunke, Sun, Changming, Xu, Chang

