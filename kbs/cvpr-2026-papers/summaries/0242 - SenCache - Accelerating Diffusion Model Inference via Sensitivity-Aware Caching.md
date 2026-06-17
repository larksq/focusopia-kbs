---
doc_type: short
full_text: sources/0242 - SenCache - Accelerating Diffusion Model Inference via Sensitivity-Aware Caching.md
---

# 0242. SenCache: Accelerating Diffusion Model Inference via Sensitivity-Aware Caching

**Source type:** CVPR 2026 accepted paper
**Paper title:** SenCache: Accelerating Diffusion Model Inference via Sensitivity-Aware Caching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Haghighi_SenCache_Accelerating_Diffusion_Model_Inference_via_Sensitivity-Aware_Caching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Haghighi_SenCache_Accelerating_Diffusion_Model_Inference_via_Sensitivity-Aware_Caching_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models achieve state-of-the-art video generation quality, but their inference remains
expensive due to the large number of sequential denoising steps. This has motivated a growing line
of research on accelerating diffusion inference. Among training-free acceleration methods, caching
reduces computation by reusing previously computed model outputs across timesteps. Existing caching
methods rely on heuristic criteria to choose cache/reuse timesteps and require extensive tuning. We
address this limitation with a principled sensitivity-aware caching framework. Specifically, we
formalize the caching error through an analysis of the model output sensitivity to perturbations in
the denoising inputs, i.e., the noisy latent and the timestep, and show that this sensitivity is a
key predictor of caching error. Based on this analysis, we propose Sensitivity-Aware Caching
(SenCache), a dynamic caching policy that adaptively selects caching timesteps on a per-sample
basis. Our framework provides a theoretical basis for adaptive caching, explains why prior empirical
heuristics can be partially effective, and extends them to a dynamic, sample-specific approach.
Experiments on Wan 2.1, CogVideoX, and LTX-Video show that SenCache achieves better visual quality
than existing caching methods under similar computational budgets.

## Key concepts

- [[concepts/diffusion-model-acceleration|Diffusion Model Acceleration]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0242 - SenCache - Accelerating Diffusion Model Inference via Sensitivity-Aware Caching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Haghighi, Yasaman, Alahi, Alexandre

