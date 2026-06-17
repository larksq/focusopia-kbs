---
doc_type: short
full_text: sources/1244 - SDUIE - Semi-Supervised Diffusion for Underwater Image Enhancement with Quant-Text Dual Control.md
---

# 1244. SDUIE: Semi-Supervised Diffusion for Underwater Image Enhancement with Quant-Text Dual Control

**Source type:** CVPR 2026 accepted paper
**Paper title:** SDUIE: Semi-Supervised Diffusion for Underwater Image Enhancement with Quant-Text Dual Control
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cong_SDUIE_Semi-Supervised_Diffusion_for_Underwater_Image_Enhancement_with_Quant-Text_Dual_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cong_SDUIE_Semi-Supervised_Diffusion_for_Underwater_Image_Enhancement_with_Quant-Text_Dual_CVPR_2026_paper.pdf

## Abstract-backed summary

Underwater images often exhibit dominant blue-green hues due to wavelength-dependent light
attenuation. While existing enhancement methods have achieved promising performance, they typically
overlook the subjective nature of visual preferences. To address this gap, we propose SDUIE, a
level-aware Semi-supervised Diffusion framework for Underwater Image Enhancement that enables dual
control through both quantitative and textual inputs. SDUIE-Quant allows continuous, numerical
adjustment of enhancement levels via low-rank adaptation weight merging within a dual-branch
diffusion model. This model comprises a supervised branch trained on synthetic
underwater-terrestrial pairs and a self-supervised branch designed to preserve the natural hues of
real-world underwater scenes. Building on this, SDUIE-Text introduces intuitive, language-guided
control by aligning semantic prompts with visual enhancement effects, leveraging the learned fusion
weights. This dual-modality design offers both precise control and flexible, user-preferred
enhancement. Experimental results demonstrate that SDUIE achieves state-of-the-art results while
better preserving the aesthetic qualities often missed by conventional methods. The source code is
in https://github.com/Xiaofeng-life/SDUIE.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-fusion|Image Fusion]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1244 - SDUIE - Semi-Supervised Diffusion for Underwater Image Enhancement with Quant-Text Dual Control]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cong, Xiaofeng, Zhang, Yu-Xin, Shen, Hao, Jin, Yeying, Hou, Junming, Gui, Jie

