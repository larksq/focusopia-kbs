---
doc_type: short
full_text: sources/1627 - Flow Map Distillation Without Data.md
---

# 1627. Flow Map Distillation Without Data

**Source type:** CVPR 2026 accepted paper
**Paper title:** Flow Map Distillation Without Data
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tong_Flow_Map_Distillation_Without_Data_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tong_Flow_Map_Distillation_Without_Data_CVPR_2026_paper.pdf

## Abstract-backed summary

State-of-the-art flow models achieve remarkable quality but require slow, iterative sampling. To
accelerate this, flow maps can be distilled from pre-trained teachers, a procedure that
conventionally requires sampling from an external dataset. We argue that this data-dependency
introduces a fundamental risk of Teacher-Data Mismatch, as a static dataset may provide an
incomplete or even misaligned representation of the teacher's full generative capabilities. This
leads us to question whether this reliance on data is truly necessary for successful flow map
distillation. In this work, we explore a data-free alternative that samples only from the prior
distribution--a distribution the teacher is guaranteed to follow by construction, thereby
circumventing the mismatch risk entirely. To demonstrate the practical viability of this philosophy,
we introduce a principled framework that learns to predict the teacher's sampling path while
actively correcting for its own compounding errors to ensure high fidelity. Our approach surpasses
all data-based counterparts and establishes a new state-of-the-art by a significant margin.
Specifically, distilling from SiT-XL/2+REPA, our method reaches an impressive FID of 1.45 on
ImageNet 256x256, and 1.49 on ImageNet 512x512, both with only 1 sampling step. We hope our work
establishes a more robust paradigm for accelerating generative models and motivates the broader
adoption of flow map distillation without data.

## Key concepts

- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]

## Source note

- [[sources/1627 - Flow Map Distillation Without Data]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tong, Shangyuan, Ma, Nanye, Xie, Saining, Jaakkola, Tommi

