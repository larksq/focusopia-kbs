---
doc_type: short
full_text: sources/2059 - ReMoGen - Real-time Human Interaction-to-Reaction Generation via Modular Learning from Diverse Data.md
---

# 2059. ReMoGen: Real-time Human Interaction-to-Reaction Generation via Modular Learning from Diverse Data

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReMoGen: Real-time Human Interaction-to-Reaction Generation via Modular Learning from Diverse Data
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_ReMoGen_Real-time_Human_Interaction-to-Reaction_Generation_via_Modular_Learning_from_Diverse_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_ReMoGen_Real-time_Human_Interaction-to-Reaction_Generation_via_Modular_Learning_from_Diverse_CVPR_2026_paper.pdf

## Abstract-backed summary

Human behaviors in real-world environments are inherently interactive, with an individual's motion
shaped by surrounding agents and the scene. Such capabilities are essential for applications in
virtual avatars, interactive animation, and human-robot collaboration. We target real-time human
interaction-to-reaction generation, which generates the ego's future motion from dynamic
multi-source cues, including others' actions, scene geometry, and optional high-level semantic
inputs. This task is fundamentally challenging due to (i) limited and fragmented interaction data
distributed across heterogeneous single-person, human-human, and human-scene domains, and (ii) the
need to produce low-latency yet high-fidelity motion responses during continuous online interaction.
To address these challenges, we propose ReMoGen (Reaction Motion Generation), a modular learning
framework for real-time interaction-to-reaction generation. ReMoGen leverages a universal motion
prior learned from large-scale single-person motion datasets and adapts it to target interaction
domains through independently trained Meta-Interaction modules, enabling robust generalization under
data-scarce and heterogeneous supervision. To support responsive online interaction, ReMoGen
performs segment-level generation together with a lightweight Frame-wise Segment Refinement module
that incorporates newly observed cues at the frame level, improving both responsiveness and temporal
coherence without expensive full-sequence inference. Extensive experiments across human-human,
human-scene, and mixed-modality interaction settings show that ReMoGen produces high-quality,
coherent, and responsive reactions, while generalizing effectively across diverse interaction
scenarios.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2059 - ReMoGen - Real-time Human Interaction-to-Reaction Generation via Modular Learning from Diverse Data]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ye, Yaoqin, Xu, Yiteng, Sun, Qin, Zhu, Xinge, Sun, Yujing, Ma, Yuexin

