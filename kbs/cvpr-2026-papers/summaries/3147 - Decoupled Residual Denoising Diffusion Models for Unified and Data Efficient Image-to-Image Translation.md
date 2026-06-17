---
doc_type: short
full_text: sources/3147 - Decoupled Residual Denoising Diffusion Models for Unified and Data Efficient Image-to-Image Translation.md
---

# 3147. Decoupled Residual Denoising Diffusion Models for Unified and Data Efficient Image-to-Image Translation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Decoupled Residual Denoising Diffusion Models for Unified and Data Efficient Image-to-Image Translation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_Decoupled_Residual_Denoising_Diffusion_Models_for_Unified_and_Data_Efficient_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_Decoupled_Residual_Denoising_Diffusion_Models_for_Unified_and_Data_Efficient_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose Decoupled Residual Denoising Diffusion models (DRDD) for unified and data-efficient
image-to-image (I2I) translation. While diffusion models have advanced I2I translation in terms of
quality and diversity, we uncover a previously under-explored property in diffusion models.
Crucially, beyond its conventional role of manifold lifting (i.e., moving data off low-dimensional
manifolds), injecting Gaussian noise facilitates domain harmonization by implicitly aligning feature
distributions across domains, a property particularly advantageous for unified I2I translation.
However, existing diffusion models prematurely erode this harmonization effect, as noise and
residuals are simultaneously removed in a single coupled diffusion process. To address this, DRDD
decouples the diffusion process into two sequential and independent diffusion stages: (1) a
stochastic noise diffusion for domain harmonization and manifold lifting, and (2) a deterministic
residual diffusion that learns the core semantic mapping entirely within the fixed-noise domain.
This decoupling preserves harmonization and manifold lifting effects throughout the transformation,
substantially simplifying the learning of unified mappings across diverse tasks and domains.
Notably, the noise diffusion stage is trained exclusively on abundant, unpaired target-domain
images, greatly improving data efficiency. Comprehensive theoretical and empirical analysis
demonstrates that DRDD is broadly compatible with mainstream diffusion models and consistently
delivers robust, unified I2I translation, even under limited paired data. Our code is available at
https://github.com/HKU-HealthAI/DRDD.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3147 - Decoupled Residual Denoising Diffusion Models for Unified and Data Efficient Image-to-Image Translation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Ziyue, Hou, Jiahe, Xia, Hongyu, Xie, Xinrui, Wang, Feifei, Zhou, Yuyin, Wang, Wei, Liu, Jiawei, Qu, Liangqiong

