---
doc_type: short
full_text: sources/3996 - Learning Latent Proxies for Controllable Single-Image Relighting.md
---

# 3996. Learning Latent Proxies for Controllable Single-Image Relighting

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Latent Proxies for Controllable Single-Image Relighting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_Learning_Latent_Proxies_for_Controllable_Single-Image_Relighting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_Learning_Latent_Proxies_for_Controllable_Single-Image_Relighting_CVPR_2026_paper.pdf

## Abstract-backed summary

Single-image relighting is highly under-constrained: small illumination changes can produce large,
nonlinear variations in shading, shadows, and specularities, while geometry and materials remain
unobserved. Existing diffusion-based approaches either rely on intrinsic- or G-buffer-based
pipelines that require dense and fragile supervision, or operate purely in latent space without
physical grounding, making fine-grained control of direction, intensity, and color unreliable. We
observe that full intrinsic decomposition is unnecessary for accurate relighting. Instead, sparse
but physically meaningful cues--indicating where illumination should change and how materials should
respond--are sufficient to guide a diffusion model. Based on this insight, we introduce LightCtrl
that integrates minimal physical priors at two levels: a few-shot latent proxy encoder that extracts
compact material-geometry cues from limited PBR supervision, and a lighting-aware mask that
identifies illumination-sensitive regions and steers the denoiser toward shading-relevant pixels. To
compensate for scarce PBR data, we refine the proxy branch using a DPO-based objective that aligns
predicted cues with perceptually preferred relighting behavior. We further present ScaLight, a
large-scale object-level dataset with systematically varied illumination and complete camera-light
metadata, enabling physically consistent and controllable training. Across object- and scene-level
benchmarks, our method achieves photometrically faithful relighting with accurate continuous
control, surpassing prior diffusion- and intrinsic-based baselines, including gains of up to +2.4 dB
PSNR and 35% lower RMSE under controlled lighting shifts.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/layered-image-decomposition|Layered Image Decomposition]]

## Source note

- [[sources/3996 - Learning Latent Proxies for Controllable Single-Image Relighting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Haoze, Wang, Zihao, Wu, Xianfeng, Bai, Yajing, Liu, Yexin, Li, Yun, Xu, Xiaogang, Yang, Harry

