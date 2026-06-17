---
doc_type: short
full_text: sources/3022 - Rethinking Knowledge Transfer in Image Quality Assessment - A Perceptual Preference Structure Alignment Perspective.md
---

# 3022. Rethinking Knowledge Transfer in Image Quality Assessment: A Perceptual Preference Structure Alignment Perspective

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking Knowledge Transfer in Image Quality Assessment: A Perceptual Preference Structure Alignment Perspective
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Rethinking_Knowledge_Transfer_in_Image_Quality_Assessment_A_Perceptual_Preference_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Rethinking_Knowledge_Transfer_in_Image_Quality_Assessment_A_Perceptual_Preference_CVPR_2026_paper.pdf

## Abstract-backed summary

As imaging scenarios diversify rapidly, Image Quality Assessment (IQA) faces a key challenge: how to
effectively transfer perceptual knowledge from existing annotated datasets to ensure reliable
quality prediction in new scenarios. However, current IQA models struggle to generalize: direct
transfer often leads to severe performance degradation, while multi-dataset joint training rarely
yields stable gains and can even harm target performance. In this work, we identify perceptual
preference structure mismatch as an important and underexplored factor behind transfer failure in
IQA. Models trained on different source datasets may rely on different perceptual cues, leading to
discrepancies in the conditional distribution P(Y|X) that hinder effective transfer. To address
this, we propose Perceptual Preference Representation (PPR), which characterizes dataset-specific
perceptual preference structures by analyzing correlations between visual features and quality
scores. Based on PPR, we define Perceptual Preference Consistency (PPC), a training-free and
interpretable measure of relative preference compatibility across datasets. Building on this, we
develop Preference-Structure-Aligned Transfer (PreSTA), which selects source samples better aligned
with the target domain in terms of perceptual preference structure. Extensive experiments show that
PreSTA achieves superior performance across cross-domain, within-domain, and targeted joint transfer
settings while using only a small fraction of source data. These results highlight that aligning
perceptual preference structures, rather than simply increasing dataset size, is crucial for
effective and data-efficient knowledge transfer in IQA. Code will be publicly available at
https://github.com/Li-aobo/PreSTA.

## Key concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/3022 - Rethinking Knowledge Transfer in Image Quality Assessment - A Perceptual Preference Structure Alignment Perspective]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Aobo, Wu, Jinjian, Liu, Yongxu, Ma, Jupo, Dong, Weisheng

