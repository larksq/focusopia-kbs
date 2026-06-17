---
doc_type: short
full_text: sources/3027 - MixFlow Training - Alleviating Exposure Bias with Slowed Interpolation Mixture.md
---

# 3027. MixFlow Training: Alleviating Exposure Bias with Slowed Interpolation Mixture

**Source type:** CVPR 2026 accepted paper
**Paper title:** MixFlow Training: Alleviating Exposure Bias with Slowed Interpolation Mixture
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_MixFlow_Training_Alleviating_Exposure_Bias_with_Slowed_Interpolation_Mixture_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_MixFlow_Training_Alleviating_Exposure_Bias_with_Slowed_Interpolation_Mixture_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper studies the training-testing discrepancy (a.k.a. exposure bias) problem for improving the
diffusion models. During training, the input of a prediction network at the training timestep is the
corresponding ground-truth noisy data that is an interpolation of the noise and the data, and during
testing, the input is the generated noisy data. We present a novel training approach, named MixFlow,
for improving the training performance. Our approach is motivated by the Slow Flow phenomenon: the
ground-truth interpolation that is the nearest to the generated noisy data at a given sampling
timestep is observed to correspond to a higher-noise timestep (termed slowed timestep), i.e., the
corresponding ground-truth timestep is slower than the sampling timestep. MixFlow leverages the
interpolations at the slowed timesteps, named slowed interpolation mixture, for post-training the
prediction network at each training timestep. Experiments over class-conditional image generation
(including SiT, REPA, and RAE) and text-to-image generation, validate the effectiveness of our
approach. Our approach MixFlow over the RAE models achieve strong generation results on ImageNet:
1.43 FID (without guidance) and 1.10 (with guidance) at 256 x256, and 1.55 FID (without guidance)
and 1.10 (with guidance) at 512 x512.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/hdr-imaging|HDR Imaging]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3027 - MixFlow Training - Alleviating Exposure Bias with Slowed Interpolation Mixture]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Hui, Lyu, Jiayue, Wang, Fu-Yun, Cheng, Kaihui, Zhu, Siyu, Wang, Jingdong

