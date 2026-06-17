---
doc_type: short
full_text: sources/0661 - LookasideVLN - Direction-Aware Aerial Vision-and-Language Navigation.md
---

# 0661. LookasideVLN: Direction-Aware Aerial Vision-and-Language Navigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** LookasideVLN: Direction-Aware Aerial Vision-and-Language Navigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ning_LookasideVLN_Direction-Aware_Aerial_Vision-and-Language_Navigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ning_LookasideVLN_Direction-Aware_Aerial_Vision-and-Language_Navigation_CVPR_2026_paper.pdf

## Abstract-backed summary

Aerial Vision-and-Language Navigation (Aerial VLN) enables unmanned aerial vehicles (UAVs) to follow
natural language instructions and navigate complex urban environments.While recent advances have
achieved progress through large-scale memory graphs and lookahead path planning, they remain limited
by shallow instruction understanding and high computational cost. In particular, existing methods
rely primarily on landmark descriptions, overlooking directional cues--a key source of spatial
context in human navigation.In this work, we propose LookasideVLN, a new paradigm that exploits
directional cues in natural language to achieve both more accurate spatial reasoning and greater
computational efficiency. LookasideVLN comprises three core components: (1) an Egocentric Lookaside
Graph (ELG) that dynamically encodes instruction-relevant landmarks and their directional
relationships, (2) a Spatial Landmark Knowledge Base (SLKB) that provides lightweight memory
retrieval from prior navigation experiences, and (3) a Lookaside MLLM Navigation Agent that aligns
multimodal information from user instructions, visual observations, and landmark-direction
information from ELG for path planning.Extensive experiments show that LookasideVLN significantly
outperforms the state-of-the-art CityNavAgent, even with a single-level lookahead, demonstrating
that leveraging directional cues is a powerful yet efficient strategy for Aerial VLN.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/vision-and-language-navigation|Vision-and-Language Navigation]]
- [[concepts/vision-language-navigation|Vision-Language Navigation]]

## Source note

- [[sources/0661 - LookasideVLN - Direction-Aware Aerial Vision-and-Language Navigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ning, Yuwei, Zhao, Ganlong, Qin, Yipeng, Liu, Si, Liu, Yang, Lin, Liang, Li, Guanbin

