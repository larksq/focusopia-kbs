---
doc_type: short
full_text: sources/1560 - HVG-3D - Bridging Real and Simulation Domains for 3D-Conditional Hand-Object Interaction Video Synthesis.md
---

# 1560. HVG-3D: Bridging Real and Simulation Domains for 3D-Conditional Hand-Object Interaction Video Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** HVG-3D: Bridging Real and Simulation Domains for 3D-Conditional Hand-Object Interaction Video Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_HVG-3D_Bridging_Real_and_Simulation_Domains_for_3D-Conditional_Hand-Object_Interaction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_HVG-3D_Bridging_Real_and_Simulation_Domains_for_3D-Conditional_Hand-Object_Interaction_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent methods have made notable progress in the visual quality of hand-object interaction video
synthesis. However, most approaches rely on 2D control signals that lack spatial expressiveness and
limit the utilization of synthetic 3D conditional data. To address these limitations, we propose
HVG-3D, a unified framework for 3D-aware hand-object interaction (HOI) video synthesis conditioned
on explicit 3D representations. To achieve a diffusion-based architecture augmented with a 3D
ControlNet, which encodes geometric and motion cues from 3D inputs to enable explicit 3D reasoning
during video synthesis, as well as the corresponding training and inference setting. To achieve
high-quality synthesis, HVG-3D is designed with two core components: (i) a 3D-aware HOI video
generation diffusion architecture that encodes geometric and motion cues from 3D inputs for explicit
3D reasoning; and (ii) a hybrid pipeline for constructing input and condition signals, enabling
flexible and precise control during both training and inference. During inference, given a single
real image and a 3D control signal from either simulation or real data, HVG-3D generates
high-fidelity, temporally consistent videos with precise spatial and temporal control. Experiments
on the TASTE-Rob dataset demonstrate that HVG-3D achieves state-of-the-art spatial fidelity,
temporal coherence, and controllability, while enabling effective utilization of both real and
simulated data.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1560 - HVG-3D - Bridging Real and Simulation Domains for 3D-Conditional Hand-Object Interaction Video Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Mingjin, Chen, Junhao, Fan, Zhaoxin, Lee, Yujian, Dang, Zichen, Wang, Lili, Cui, Yawen, Chau, Lap-Pui, Wang, Yi

