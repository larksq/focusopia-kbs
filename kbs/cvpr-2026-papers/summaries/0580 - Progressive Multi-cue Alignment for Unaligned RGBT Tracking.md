---
doc_type: short
full_text: sources/0580 - Progressive Multi-cue Alignment for Unaligned RGBT Tracking.md
---

# 0580. Progressive Multi-cue Alignment for Unaligned RGBT Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** Progressive Multi-cue Alignment for Unaligned RGBT Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jin_Progressive_Multi-cue_Alignment_for_Unaligned_RGBT_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jin_Progressive_Multi-cue_Alignment_for_Unaligned_RGBT_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

Unaligned RGBT tracking aims to achieve robust target localization across spatially misaligned RGB
and thermal infrared (TIR) videos, a crucial challenge for deploying RGBT tracking in real-world
scenarios. Existing methods often calculate all cross-modal alignment parameters (i.e., spatial
shift and scale change) simultaneously, but suffer from two major limitations. 1) They are difficult
to adapt to different degrees of unaligned difficulty during tracking. 2) They usually require
complex models to handle challenging scenarios, resulting in a large computational burden. To
overcome these limitations, we propose a novel Progressive Multi-cue Alignment framework called
PMATrack, which disentangles the calculation of cross-modal alignment parameters in a progressive
manner and dynamically selects appropriate cues to handle different challenges, thereby enabling
robust and efficient unaligned RGBT tracking. In particular, PMATrack divides the cross-modal
alignment parameter estimation into three stages to progressively perform center offset computation,
scale transformation estimation, and global refinement. At each stage, we design a difficulty-aware
router to adaptively select the appropriate alignment expert based on the cross-modal alignment
complexity, thereby reducing computational redundancy. In addition, we build a high-quality video
benchmark called MUART244 to facilitate the comprehensive evaluation of different unaligned RGBT
tracking algorithms. Extensive experiments demonstrate the outstanding performance of PMATrack
against existing state-of-the-art methods. The code and dataset will be available at
https://github.com/NOP1224/Unaligned_RGBT_Tracking.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Source note

- [[sources/0580 - Progressive Multi-cue Alignment for Unaligned RGBT Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jin, Jiandong, Li, Chenglong, Feng, Hao, Lu, Andong, Huang, Lili, Tang, Jin

