---
doc_type: short
full_text: sources/2039 - Training-free Motion Factorization for Compositional Video Generation.md
---

# 2039. Training-free Motion Factorization for Compositional Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Training-free Motion Factorization for Compositional Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Training-free_Motion_Factorization_for_Compositional_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Training-free_Motion_Factorization_for_Compositional_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Compositional video generation aims to synthesize multiple instances with diverse appearance and
motion. However, current approaches mainly focus on binding semantics, neglecting to understand
diverse motion categories specified in prompts. In this paper, we propose a motion factorization
framework that decomposes complex motion into three primary categories: motionlessness, rigid
motion, and non-rigid motion. Specifically, our framework follows a planning before generation
paradigm. (1) During planning, we reason about motion laws on the motion graph to obtain frame-wise
changes in the shape and position of each instance. This alleviates semantic ambiguities in the user
prompt by organizing it into a structured representation of instances and their interactions. (2)
During generation, we modulate the synthesis of distinct motion categories in a disentangled manner.
Conditioned on the motion cues, guidance branches stabilize appearance in motionless regions,
preserve rigid-body geometry, and regularize local non-rigid deformations. Crucially, our two
modules are model-agnostic, which can be seamlessly incorporated into various diffusion model
architectures. Extensive experiments demonstrate that our framework achieves impressive performance
in motion synthesis on real-world benchmarks. Code is available at
https://github.com/ZixuanWang0525/MF-CVG.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2039 - Training-free Motion Factorization for Compositional Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zixuan, Zhou, Ziqin, Chen, Feng, Peng, Duo, Hu, Yixin, Li, Changsheng, Lei, Yinjie

