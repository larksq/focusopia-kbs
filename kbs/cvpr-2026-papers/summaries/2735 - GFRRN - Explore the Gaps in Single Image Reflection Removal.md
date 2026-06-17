---
doc_type: short
full_text: sources/2735 - GFRRN - Explore the Gaps in Single Image Reflection Removal.md
---

# 2735. GFRRN: Explore the Gaps in Single Image Reflection Removal

**Source type:** CVPR 2026 accepted paper
**Paper title:** GFRRN: Explore the Gaps in Single Image Reflection Removal
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_GFRRN_Explore_the_Gaps_in_Single_Image_Reflection_Removal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_GFRRN_Explore_the_Gaps_in_Single_Image_Reflection_Removal_CVPR_2026_paper.pdf

## Abstract-backed summary

Prior dual-stream methods with the feature interaction mechanism have achieved remarkable
performance in single image reflection removal (SIRR). However, they often struggle with (1)
semantic understanding gap between the features of pre-trained models and those of reflection
removal models, and (2) reflection label inconsistencies between synthetic and real-world training
data. In this work, we first adopt the parameter efficient fine-tuning (PEFT) strategy by
integrating several learnable Mona layers into the pre-trained model to align the training
directions. Then, a label generator is designed to unify the reflection labels for both synthetic
and real-world data. In addition, a Gaussian-based Adaptive Frequency Learning Block (G-AFLB) is
proposed to adaptively learn and fuse the frequency priors, and a Dynamic Agent Attention (DAA) is
employed as an alternative to window-based attention by dynamically modeling the significance levels
across windows (inter-) and within an individual window (intra-). These components constitute our
proposed Gap-Free Reflection Removal Network (GFRRN). Extensive experiments demonstrate the
effectiveness of our GFRRN, achieving superior performance against state-of-the-art SIRR methods.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]

## Source note

- [[sources/2735 - GFRRN - Explore the Gaps in Single Image Reflection Removal]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Yu, He, Zewei, Liu, Xingyu, Chen, Zixuan, Lu, Zhe-Ming

