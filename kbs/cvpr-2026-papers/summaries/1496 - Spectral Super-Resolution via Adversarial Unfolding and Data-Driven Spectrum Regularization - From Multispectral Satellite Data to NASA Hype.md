---
doc_type: short
full_text: sources/1496 - Spectral Super-Resolution via Adversarial Unfolding and Data-Driven Spectrum Regularization - From Multispectral Satellite Data to NASA Hype.md
---

# 1496. Spectral Super-Resolution via Adversarial Unfolding and Data-Driven Spectrum Regularization: From Multispectral Satellite Data to NASA Hyperspectral Image

**Source type:** CVPR 2026 accepted paper
**Paper title:** Spectral Super-Resolution via Adversarial Unfolding and Data-Driven Spectrum Regularization: From Multispectral Satellite Data to NASA Hyperspectral Image
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Young_Spectral_Super-Resolution_via_Adversarial_Unfolding_and_Data-Driven_Spectrum_Regularization_From_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Young_Spectral_Super-Resolution_via_Adversarial_Unfolding_and_Data-Driven_Spectrum_Regularization_From_CVPR_2026_paper.pdf

## Abstract-backed summary

The European Space Agency's Sentinel-2 satellite provides global multispectral coverage for remote
sensing (RS) applications. However, limited spectral resolution (12 bands) and non-unified spatial
resolution (60/20/10 m) restrict their practicality. In contrast, the high spectral-spatial
resolution sensor (e.g., NASA's AVIRIS-NG) covers only the American region due to practical
considerations. This raises a fundamental question: "Can a global hyperspectral coverage be achieved
by reconstructing Sentinel-2 data to NASA hyperspectral images?" This study aims to achieve spectral
super-resolution from 12-to-186 and unify the spatial resolution of Sentinel-2 data to 5 m. To
enable a reliable and efficient reconstruction, we formulate a novel deep unfolding framework
regularized by a data-driven spectrum prior from PriorNet, instead of relying on implicit deep
priors as conventional deep unfolding does. Moreover, an adversarial term is integrated into the
unfolded architecture, enabling the discriminator to guide the reconstruction in both the training
and testing phases; we term this novel concept unfolding adversarial learning (UAL). Experiments
show that our UALNet outperforms the next-best Transformer in PSNR, SSIM, and SAM, while requiring
only 15% MACs and 20 times fewer parameters. The associated code is publicly available at
https://github.com/IHCLab/UALNet.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/1496 - Spectral Super-Resolution via Adversarial Unfolding and Data-Driven Spectrum Regularization - From Multispectral Satellite Data to NASA Hype]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Young, Si-Sheng, Lin, Chia-Hsiang

