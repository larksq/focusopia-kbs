---
doc_type: short
full_text: sources/2543 - WorldReel - 4D Video Generation with Consistent Geometry and Motion Modeling.md
---

# 2543. WorldReel: 4D Video Generation with Consistent Geometry and Motion Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** WorldReel: 4D Video Generation with Consistent Geometry and Motion Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fang_WorldReel_4D_Video_Generation_with_Consistent_Geometry_and_Motion_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fang_WorldReel_4D_Video_Generation_with_Consistent_Geometry_and_Motion_Modeling_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent video generators achieve striking photorealism, yet remain fundamentally inconsistent in 3D.
We present WorldReel, a 4D video generator that is natively spatio-temporally consistent. WorldReel
jointly produces RGB frames together with 4D scene representations, including pointmaps, camera
trajectory, and dense flow mapping, enabling coherent geometry and appearance modeling over time.
Our explicit 4D representation enforces a single underlying scene that persists across viewpoints
and dynamic content, yielding videos that remain consistent even under large non-rigid motion and
significant camera movement.We train WorldReel by carefully combining synthetic and real data:
synthetic data provides precise 4D supervision (geometry, motion, and camera), while real videos
contribute visual diversity and realism. This blend allows WorldReel to generalize to in-the-wild
footage while preserving strong geometric fidelity. Extensive experiments demonstrate that WorldReel
sets a new state-of-the-art for consistent video generation with dynamic scenes and moving cameras,
improving metrics of geometric consistency, motion coherence, and reducing view-time artifacts over
competing methods. We believe that WorldReel brings video generation closer to 4D-consistent world
modeling, where agents can render, interact, and reason about scenes through a single and stable
spatiotemporal representation. Project page: https://bshfang.github.io/worldreel/

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2543 - WorldReel - 4D Video Generation with Consistent Geometry and Motion Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fang, Shaoheng, Jiang, Hanwen, Bai, Yunpeng, Mitra, Niloy J., Huang, Qixing

