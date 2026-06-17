---
doc_type: short
full_text: sources/0197 - Do You Know Where Your Camera Is? View-Invariant Policy Learning with Camera Conditioning.md
---

# 0197. Do You Know Where Your Camera Is? View-Invariant Policy Learning with Camera Conditioning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Do You Know Where Your Camera Is? View-Invariant Policy Learning with Camera Conditioning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.02268v1
- PDF: https://arxiv.org/pdf/2510.02268v1

## Abstract-backed summary

We study view-invariant imitation learning by explicitly conditioning policies on camera extrinsics.
Using Plucker embeddings of per-pixel rays, we show that conditioning on extrinsics significantly
improves generalization across viewpoints for standard behavior cloning policies, including ACT,
Diffusion Policy, and SmolVLA. To evaluate policy robustness under realistic viewpoint shifts, we
introduce six manipulation tasks in RoboSuite and ManiSkill that pair "fixed" and "randomized" scene
variants, decoupling background cues from camera pose. Our analysis reveals that policies without
extrinsics often infer camera pose using visual cues from static backgrounds in fixed scenes; this
shortcut collapses when workspace geometry or camera placement shifts. Conditioning on extrinsics
restores performance and yields robust RGB-only control without depth. We release the tasks,
demonstrations, and code at https://ripl.github.io/know_your_camera/ .

## Key concepts

- [[concepts/aware-policy|Aware Policy]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/policy-that|Policy That]]

## Source note

- [[sources/0197 - Do You Know Where Your Camera Is? View-Invariant Policy Learning with Camera Conditioning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Tianchong Jiang, Jingtian Ji, Xiangshan Tan, Jiading Fang, Anand Bhattad, Vitor Guizilini, Matthew R. Walter

