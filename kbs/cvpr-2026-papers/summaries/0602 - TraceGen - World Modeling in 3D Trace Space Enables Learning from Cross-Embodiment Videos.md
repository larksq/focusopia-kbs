---
doc_type: short
full_text: sources/0602 - TraceGen - World Modeling in 3D Trace Space Enables Learning from Cross-Embodiment Videos.md
---

# 0602. TraceGen: World Modeling in 3D Trace Space Enables Learning from Cross-Embodiment Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** TraceGen: World Modeling in 3D Trace Space Enables Learning from Cross-Embodiment Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_TraceGen_World_Modeling_in_3D_Trace_Space_Enables_Learning_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_TraceGen_World_Modeling_in_3D_Trace_Space_Enables_Learning_from_CVPR_2026_paper.pdf

## Abstract-backed summary

Learning new robot tasks on new platforms and in new scenes from only a handful of demonstrations
remains challenging. While videos of other embodiments---humans and different robots---are abundant,
differences in embodiment, camera, and environment hinder their direct use. We address the
small-data problem by introducing a unifying, symbolic representation---a compact 3D "trace-space"
of scene-level trajectories---that enables learning from cross-embodiment, cross-environment, and
cross-task videos. We present TraceGen, a world model that predicts future motion in trace-space
rather than pixel space, abstracting away appearance while retaining the geometric structure needed
for manipulation. To train TraceGen at scale, we develop TraceForge, a data pipeline that transforms
heterogeneous human and robot videos into consistent 3D traces, yielding a corpus of 123K videos and
1.8M observation--trace--language triplets. Pretraining on this corpus produces a transferable 3D
motion prior that adapts efficiently: with just five target robot videos, TraceGen attains 80%
success across four tasks while offering 50-600x faster inference than state-of-the-art video-based
world models. In the more challenging case where only five uncalibrated human demonstration videos
captured on a handheld phone are available, it still reaches 67.5% success on a real robot,
highlighting TraceGen's ability to adapt across embodiments without heavy pixel-space generation.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/0602 - TraceGen - World Modeling in 3D Trace Space Enables Learning from Cross-Embodiment Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Seungjae, Jung, Yoonkyo, Chun, Inkook, Lee, Yao-Chih, Cai, Zikui, Huang, Hongjia, Talreja, Aayush, Dao, Tan, Liang, Yongyuan, Huang, Jia-Bin, Huang, Furong

