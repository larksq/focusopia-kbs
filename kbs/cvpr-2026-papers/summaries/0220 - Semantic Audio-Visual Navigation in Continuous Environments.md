---
doc_type: short
full_text: sources/0220 - Semantic Audio-Visual Navigation in Continuous Environments.md
---

# 0220. Semantic Audio-Visual Navigation in Continuous Environments

**Source type:** CVPR 2026 accepted paper
**Paper title:** Semantic Audio-Visual Navigation in Continuous Environments
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zeng_Semantic_Audio-Visual_Navigation_in_Continuous_Environments_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zeng_Semantic_Audio-Visual_Navigation_in_Continuous_Environments_CVPR_2026_paper.pdf

## Abstract-backed summary

Audio-visual navigation enables embodied agents to navigate toward sound-emitting targets by
leveraging both auditory and visual cues. However, most existing approaches rely on precomputed room
impulse responses (RIRs) for binaural audio rendering, restricting agents to discrete grid positions
and leading to spatially discontinuous observations. To establish a more realistic setting, we
introduce Semantic Audio-Visual Navigation in Continuous Environments (SAVN-CE), where agents can
move freely in 3D spaces and perceive temporally and spatially coherent audio-visual streams. In
this setting, targets may intermittently become silent or stop emitting sound entirely, causing
agents to lose goal information. To tackle this challenge, we propose MAGNet, a multimodal
transformer-based model that jointly encodes spatial and semantic goal representations and
integrates historical context with self-motion cues to enable memory-augmented goal reasoning.
Comprehensive experiments demonstrate that MAGNet significantly outperforms state-of-the-art
methods, achieving up to a 12.1% absolute improvement in success rate. These results also highlight
its robustness to short-duration sounds and long-distance navigation scenarios. The code is
available at https://github.com/yichenzeng24/SAVN-CE.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/embodied-navigation|Embodied Navigation]]

## Source note

- [[sources/0220 - Semantic Audio-Visual Navigation in Continuous Environments]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zeng, Yichen, Wang, Hebaixu, Liu, Meng, Zhou, Yu, Gao, Chen, Chen, Kehan, Huang, Gongping

