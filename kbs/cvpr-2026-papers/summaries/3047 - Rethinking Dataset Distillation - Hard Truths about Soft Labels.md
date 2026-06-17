---
doc_type: short
full_text: sources/3047 - Rethinking Dataset Distillation - Hard Truths about Soft Labels.md
---

# 3047. Rethinking Dataset Distillation: Hard Truths about Soft Labels

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking Dataset Distillation: Hard Truths about Soft Labels
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dey_Rethinking_Dataset_Distillation_Hard_Truths_about_Soft_Labels_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dey_Rethinking_Dataset_Distillation_Hard_Truths_about_Soft_Labels_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite the perceived success of large-scale dataset distillation (DD) methods, recent evidence [??]
finds that simple random image baselines perform on-par with state-of-the-art DD methods like SRe2L
[??] due to the use of soft labels during downstream model training. This is in contrast with the
findings in coreset literature, where high-quality coresets consistently outperform random subsets
in the hard-label (HL) setting. To understand this discrepancy, we perform a detailed scalability
analysis to examine the role of data quality under different label regimes, ranging from abundant
soft labels (termed as SL+KD regime) to fixed soft labels (SL) and hard labels (HL). Our analysis
reveals that high-quality coresets fail to convincingly outperform the random baseline in both SL
and SL+KD regimes. In the SL+KD setting, performance further approaches near-optimal levels relative
to the full dataset, regardless of subset size or quality, for a given compute budget. This
performance saturation calls into question the widespread practice of using soft labels for model
evaluation, where unlike the HL setting, subset quality has negligible influence. A subsequent
systematic evaluation of five large-scale and four small-scale DD methods in the HL setting reveals
that only RDED [??] reliably outperforms random baselines on ImageNet-1K, but can still lag behind
strong coreset methods due to its over-reliance on easy sample patches. Based on this, we introduce
CAD-Prune, a compute-aware pruning metric that efficiently identifies samples of optimal difficulty
for a given compute budget, and use it to develop CA2D, a compute-aligned DD method, outperforming
current DD methods on ImageNet-1K at various IPC settings. Together, our findings uncover many
insights into current DD research and establish useful tools to advance data-efficient learning for
both coresets and DD.

## Key concepts

- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]

## Source note

- [[sources/3047 - Rethinking Dataset Distillation - Hard Truths about Soft Labels]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dey, Priyam, Sahdev, Aditya, Bhati, Sunny, Mopuri, Konda Reddy, Radhakrishnan, Venkatesh Babu

