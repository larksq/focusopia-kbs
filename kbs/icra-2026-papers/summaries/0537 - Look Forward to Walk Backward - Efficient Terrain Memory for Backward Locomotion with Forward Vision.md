---
doc_type: short
full_text: sources/0537 - Look Forward to Walk Backward - Efficient Terrain Memory for Backward Locomotion with Forward Vision.md
---

# 0537. Look Forward to Walk Backward: Efficient Terrain Memory for Backward Locomotion with Forward Vision

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Look Forward to Walk Backward: Efficient Terrain Memory for Backward Locomotion with Forward Vision
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.03138v1
- PDF: https://arxiv.org/pdf/2603.03138v1

## Abstract-backed summary

Legged robots with egocentric forward-facing depth cameras can couple exteroception and
proprioception to achieve robust forward agility on complex terrain. When these robots walk
backward, the forward-only field of view provides no preview. Purely proprioceptive controllers can
remain stable on moderate ground when moving backward but cannot fully exploit the robot's
capabilities on complex terrain and must collide with obstacles. We present Look Forward to Walk
Backward (LF2WB), an efficient terrain-memory locomotion framework that uses forward egocentric
depth and proprioception to write a compact associative memory during forward motion and to retrieve
it for collision-free backward locomotion without rearward vision. The memory backbone employs a
delta-rule selective update that softly removes then writes the memory state along the active
subspace. Training uses hardware-efficient parallel computation, and deployment runs recurrent,
constant-time per-step inference with a constant-size state, making the approach suitable for
onboard processors on low-cost robots. Experiments in both simulations and real-world scenarios
demonstrate the effectiveness of our method, improving backward agility across complex terrains
under limited sensing.

## Key concepts

- [[concepts/collision-free|Collision Free]]
- [[concepts/low-cost|Low Cost]]

## Source note

- [[sources/0537 - Look Forward to Walk Backward - Efficient Terrain Memory for Backward Locomotion with Forward Vision]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Shixin Luo, Songbo Li, Yuan Hao, Yaqi Wang, Jun Zheng, Jun Wu, Qiuguo Zhu

