---
doc_type: short
full_text: sources/3170 - CRAFT - Aligning Diffusion Models with Fine-Tuning Is Easier Than You Think.md
---

# 3170. CRAFT: Aligning Diffusion Models with Fine-Tuning Is Easier Than You Think

**Source type:** CVPR 2026 accepted paper
**Paper title:** CRAFT: Aligning Diffusion Models with Fine-Tuning Is Easier Than You Think
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_CRAFT_Aligning_Diffusion_Models_with_Fine-Tuning_Is_Easier_Than_You_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_CRAFT_Aligning_Diffusion_Models_with_Fine-Tuning_Is_Easier_Than_You_CVPR_2026_paper.pdf

## Abstract-backed summary

Aligning Diffusion models has achieved remarkable breakthroughs in generating high-quality, human
preference-aligned images. Existing techniques, such as supervised fine-tuning (SFT) and DPO-style
preference optimization, have become principled tools for fine-tuning diffusion models. However, SFT
relies on high-quality images that are costly to obtain, while DPO-style methods depend on
large-scale preference datasets, which are often inconsistent in quality. Beyond data dependency,
these methods are further constrained by computational inefficiency. To address these two
challenges, we propose Composite Reward Assisted Fine-Tuning (CRAFT), a lightweight yet powerful
fine-tuning paradigm that requires significantly reduced training data while maintaining
computational efficiency. It first leverages a Composite Reward Filtering (CRF) technique to
construct a high-quality and consistent training dataset and then perform an enhanced variant of
SFT. We also theoretically prove that CRAFT actually optimizes the lower bound of group-based
reinforcement learning, establishing a principled connection between SFT with selected data and
reinforcement learning. Our extensive empirical results demonstrate that CRAFT with only 100 samples
can easily outperform recent SOTA preference optimization methods with thousands of
preference-paired samples. Moreover, CRAFT can even achieve 11-220xfaster convergences than the
baseline preference optimization methods, highlighting its extremely high efficiency.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3170 - CRAFT - Aligning Diffusion Models with Fine-Tuning Is Easier Than You Think]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Zening, Xie, Zhengpeng, Bai, Lichen, Shao, Shitong, Yang, Shuo, Xie, Zeke

