---
doc_type: short
full_text: sources/1367 - Time Without Time - Pseudo-Temporal Representation for Space-Time Super-Resolution.md
---

# 1367. Time Without Time: Pseudo-Temporal Representation for Space-Time Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** Time Without Time: Pseudo-Temporal Representation for Space-Time Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_Time_Without_Time_Pseudo-Temporal_Representation_for_Space-Time_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_Time_Without_Time_Pseudo-Temporal_Representation_for_Space-Time_Super-Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

Space-time video super-resolution (STVSR) is a task aimed at simultaneously upsampling a video in
both spatial and temporal dimensions. Previous studies on STVSR have primarily focused on
task-specific architectures and modeling paradigms, while effective pretraining strategies remain
underexplored. In this paper, we propose a pseudo-temporal space-time reconstruction pretraining
framework for STVSR networks that enables effective use of image datasets, which naturally provide
strong spatial cues. Each training sample is constructed by duplicating a single image into a
pseudo-temporal video and independently zero-filling random pixel regions across its frames. Instead
of designing a separate pretraining module, we pretrain the STVSR network on a task aligned with its
core objectives of spatial restoration and cross-frame aggregation. The model learns to reconstruct
clean, higher-spatio-temporal-resolution outputs from degraded, pseudo-temporal inputs, with a
modulation factor encouraging greater focus on difficult regions. Extensive experiments show that
our simple pretraining significantly improves STVSR performance and outperforms existing video
representation learning approaches. We note our method is effective even when pretraining and
finetuning with a limited quantity of data.

## Key concepts

- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/video-representation-learning|Video Representation Learning]]

## Source note

- [[sources/1367 - Time Without Time - Pseudo-Temporal Representation for Space-Time Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choi, Hee Min, Kang, Hyoa, Kim, Suji, Oh, Dokwan, Cho, Nam Ik

