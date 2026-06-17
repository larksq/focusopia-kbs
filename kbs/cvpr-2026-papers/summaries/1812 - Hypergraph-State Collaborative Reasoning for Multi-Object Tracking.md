---
doc_type: short
full_text: sources/1812 - Hypergraph-State Collaborative Reasoning for Multi-Object Tracking.md
---

# 1812. Hypergraph-State Collaborative Reasoning for Multi-Object Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** Hypergraph-State Collaborative Reasoning for Multi-Object Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_Hypergraph-State_Collaborative_Reasoning_for_Multi-Object_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_Hypergraph-State_Collaborative_Reasoning_for_Multi-Object_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

Motion reasoning serves as the cornerstone of multi-object tracking (MOT), as it enables consistent
association of targets across frames. However, existing motion estimation approaches face two major
limitations: (1) instability caused by noisy or probabilistic predictions, and (2) vulnerability
under occlusion, where trajectories often fragment once visual cues disappear.To overcome these
issues, we propose a collaborative reasoning framework that enhances motion estimation through joint
inference among multiple correlated objects. By allowing objects with similar motion states to
mutually constrain and refine each other, our framework stabilizes noisy trajectories and infers
plausible motion continuity even when target is occluded.To realize this concept, we design
HyperSSM, an architecture that integrates Hypergraph computation and a State Space Model (SSM) for
unified spatial-temporal reasoning. The Hypergraph module captures spatial motion correlations
through dynamic hyperedges, while the SSM enforces temporal smoothness via structured state
transitions. This synergistic design enables simultaneous optimization of spatial consensus and
temporal coherence, resulting in robust and stable motion estimation.Extensive experiments on four
mainstream and diverse benchmarks(MOT17, MOT20, DanceTrack, and SportsMOT) covering various motion
patterns and scene complexities, demonstrate that our approach achieves state-of-the-art performance
across a wide range of tracking scenarios.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]

## Source note

- [[sources/1812 - Hypergraph-State Collaborative Reasoning for Multi-Object Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Song, Zikai, Yu, Junqing, Chen, Yi-Ping Phoebe, Yang, Wei, Wang, Xinchao

