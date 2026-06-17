---
doc_type: short
full_text: sources/0277 - One-Policy-Fits-All - Geometry-Aware Action Latents for Cross-Embodiment Manipulation.md
---

# 0277. One-Policy-Fits-All: Geometry-Aware Action Latents for Cross-Embodiment Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** One-Policy-Fits-All: Geometry-Aware Action Latents for Cross-Embodiment Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.14522v1
- PDF: https://arxiv.org/pdf/2603.14522v1

## Abstract-backed summary

Cross-embodiment manipulation is crucial for enhancing the scalability of robot manipulation and
reducing the high cost of data collection. However, the significant differences between embodiments,
such as variations in action spaces and structural disparities, pose challenges for joint training
across multiple sources of data. To address this, we propose One-Policy-Fits-All (OPFA), a framework
that enables learning a single, versatile policy across multiple embodiments. We first learn a
Geometry-Aware Latent Representation (GaLR), which leverages 3D convolution networks and
transformers to build a shared latent action space across different embodiments. Then we design a
unified latent retargeting decoder that extracts embodiment-specific actions from the latent
representations, without any embodiment-specific decoder tuning. OPFA enables end-to-end co-training
of data from diverse embodiments, including various grippers and dexterous hands with arbitrary
degrees of freedom, significantly improving data efficiency and reducing the cost of skill transfer.
We conduct extensive experiments across 11 different end-effectors. The results demonstrate that
OPFA significantly improves policy performance in diverse settings by leveraging heterogeneous
embodiment data. For instance, cross-embodiment co-training can improve success rates by more than
50% compared to single-source training. Moreover, by adding only a few demonstrations from a new
embodiment (e.g., eight), OPFA can achieve performance comparable to that of a well-trained model
with 72 demonstrations.

## Key concepts

- [[concepts/action-space|Action Space]]
- [[concepts/aware-policy|Aware Policy]]
- [[concepts/cross-embodiment|Cross Embodiment]]
- [[concepts/geometry-aware|Geometry Aware]]

## Source note

- [[sources/0277 - One-Policy-Fits-All - Geometry-Aware Action Latents for Cross-Embodiment Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Juncheng Mu, Sizhe Yang, Hojin Bae, Feiyu Jia, Qingwei Ben, Boyi Li, Huazhe Xu, Jiangmiao Pang

