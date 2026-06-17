---
doc_type: short
full_text: sources/1591 - Matching Every Pair to Track Every Point - PairFormer for All-Pairs Tracking and Video Trajectory Fields.md
---

# 1591. Matching Every Pair to Track Every Point: PairFormer for All-Pairs Tracking and Video Trajectory Fields

**Source type:** CVPR 2026 accepted paper
**Paper title:** Matching Every Pair to Track Every Point: PairFormer for All-Pairs Tracking and Video Trajectory Fields
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Matching_Every_Pair_to_Track_Every_Point_PairFormer_for_All-Pairs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Matching_Every_Pair_to_Track_Every_Point_PairFormer_for_All-Pairs_CVPR_2026_paper.pdf

## Abstract-backed summary

Tracking-any-point (TAP) answers query-conditioned correspondence but leaves the dense, all-pairs
structure of a video implicit. We formulate All-Pairs Tracking (APT): given a video, predict dense
displacement and visibility for every source-target frame pair, from which per-pixel trajectories
can be read out. To this end, we propose PairFormer, a feed-forward transformer that addresses APT
in a single pass. A spatio-temporal patch encoder computes temporally conditioned features for all
frames. \revaddtwo CorrBank builds a learnable correlation bank for each frame pair and produces
pairwise motion tokens. A broadcast motion mixer aggregates trajectory-wise context and broadcasts
it back to refine the pairwise motion tokens. A trajectory head first predicts coarse dense
displacement, visibility, and confidence, and then refines them iteratively to form a coherent
all-pairs trajectory field. To support APT at scale, we develop PAIRender, a data platform that
synthesizes photo-realistic dynamic scenes with dense annotations. From PAIRender we derive a
training set (\pi-R10K) and a benchmark (APT-Bench) with an all-to-all evaluation protocol.
Experiments show that PairFormer achieves strong performance on APT-Bench and competitive results on
standard TAP benchmarks. Code and dataset will be released upon publication.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/point-tracking|Point Tracking]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Source note

- [[sources/1591 - Matching Every Pair to Track Every Point - PairFormer for All-Pairs Tracking and Video Trajectory Fields]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Guangyang, Ding, Youran, Che, Xinyu, Sun, Benyuan, Yang, Yi, Liu, Xiaohong

