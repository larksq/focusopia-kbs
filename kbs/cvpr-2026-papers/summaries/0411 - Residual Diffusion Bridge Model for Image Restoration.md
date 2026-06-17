---
doc_type: short
full_text: sources/0411 - Residual Diffusion Bridge Model for Image Restoration.md
---

# 0411. Residual Diffusion Bridge Model for Image Restoration

**Source type:** CVPR 2026 accepted paper
**Paper title:** Residual Diffusion Bridge Model for Image Restoration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Residual_Diffusion_Bridge_Model_for_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Residual_Diffusion_Bridge_Model_for_Image_Restoration_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion bridge models establish probabilistic paths between arbitrary paired distributions and
exhibit great potential for universal image restoration. Most existing methods merely treat them as
simple variants of stochastic interpolants, lacking a unified analytical perspective. Besides, they
indiscriminately reconstruct images through global noise injection and removal, inevitably
distorting undegraded regions due to imperfect reconstruction. To address these challenges, we
propose the R esidual D iffusion B ridge M odel (RDBM). Specifically, we theoretically reformulate
the stochastic differential equations of generalized diffusion bridge and derive the analytical
formulas of its forward and reverse processes. Crucially, we leverage the residuals from given
distributions to modulate the noise injection and removal, enabling adaptive restoration of degraded
regions while preserving intact others. Additionally, we unravel the fundamental mathematical
essence of existing bridge models, all of which are special cases of RDBM and empirically
demonstrate the optimality of our proposed models. Extensive experiments are conducted to
demonstrate the state-of-the-art performance of our method both qualitatively and quantitatively
across diverse image restoration tasks. Code is publicly available at
https://github.com/MiliLab/RDBM.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0411 - Residual Diffusion Bridge Model for Image Restoration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Hebaixu, Zhang, Jing, Chen, Haoyang, Guo, Haonan, Wang, Di, Ma, Jiayi, Du, Bo

