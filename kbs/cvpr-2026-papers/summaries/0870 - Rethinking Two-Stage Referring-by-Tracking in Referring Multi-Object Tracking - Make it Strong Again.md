---
doc_type: short
full_text: sources/0870 - Rethinking Two-Stage Referring-by-Tracking in Referring Multi-Object Tracking - Make it Strong Again.md
---

# 0870. Rethinking Two-Stage Referring-by-Tracking in Referring Multi-Object Tracking: Make it Strong Again

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking Two-Stage Referring-by-Tracking in Referring Multi-Object Tracking: Make it Strong Again
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Rethinking_Two-Stage_Referring-by-Tracking_in_Referring_Multi-Object_Tracking_Make_it_Strong_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Rethinking_Two-Stage_Referring-by-Tracking_in_Referring_Multi-Object_Tracking_Make_it_Strong_CVPR_2026_paper.pdf

## Abstract-backed summary

Referring Multi-Object Tracking (RMOT) aims to track multiple objects specified by natural language
expressions in videos. With the recent significant progress of one-stage methods, the two-stage
Referring-by-Tracking (RBT) paradigm has gradually lost its popularity. However, its lower training
cost and flexible incremental deployment remain irreplaceable. Rethinking existing two-stage RBT
frameworks, we identify two fundamental limitations: the overly heuristic feature construction and
fragile correspondence modeling. To address these issues, we propose FlexHook, a novel two-stage RBT
framework. In FlexHook, the proposed Conditioning Hook (C-Hook) redefines the feature construction
by a sampling-based strategy and language-conditioned cue injection. Then, we introduce a Pairwise
Correspondence Decoder (PCD) that replaces CLIP-based similarity matching with active correspondence
modeling, yielding a more flexible and robust strategy. Extensive experiments on multiple benchmarks
(Refer-KITTI/v2, Refer-Dance, and LaMOT) demonstrate that FlexHook becomes the first two-stage RBT
approach to outperform current state-of-the-art methods both performance and efficiency. Code is
available at https://github.com/buptLwz/FlexHook.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]

## Source note

- [[sources/0870 - Rethinking Two-Stage Referring-by-Tracking in Referring Multi-Object Tracking - Make it Strong Again]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Weize, Du, Yunhao, Yin, Qixiang, Zhao, Zhicheng, Su, Fei

