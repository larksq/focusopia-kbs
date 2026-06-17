---
doc_type: short
full_text: sources/1401 - Dynamics - Language-Based Representation for Inferring Rigid-Body Dynamics From Videos.md
---

# 1401. Dynamics: Language-Based Representation for Inferring Rigid-Body Dynamics From Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dynamics: Language-Based Representation for Inferring Rigid-Body Dynamics From Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kao_Dynamics_Language-Based_Representation_for_Inferring_Rigid-Body_Dynamics_From_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kao_Dynamics_Language-Based_Representation_for_Inferring_Rigid-Body_Dynamics_From_Videos_CVPR_2026_paper.pdf

## Abstract-backed summary

Inferring rigid-body physical states and properties from monocular videos is a fundamental step
toward physics-based perception and simulation. Existing approaches assume specific underlying
physical systems, object types, and camera poses, which are unable to generalize to complex
real-world settings. We introduce Dynamics, a vision-language framework that uses language as a
unified representation of rigid-body dynamics. Instead of directly predicting parameters, Dynamics
generates scene configurations in a structured text format for physics simulation. We enhance the
model's generalization by integrating natural language motion reasoning and leveraging optical flow
as a semantic-agnostic input. On the CLEVRER dataset, Dynamics achieves a segmentation IoU of 0.30,
a 7ximprovement over leading VLMs (InternVL3-8B, Qwen2.5-VL-7B and Claude-4-Sonnet). Further,
test-time sampling and evolutionary search further boost performance by 27% and 120% in segmentation
IoU, respectively. Finally, we demonstrate strong transfer to a new dataset of 235 real-world
rigid-body videos, highlighting the potential of language-driven physics inference for bridging
perception and simulation.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1401 - Dynamics - Language-Based Representation for Inferring Rigid-Body Dynamics From Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kao, Chia-Hsiang, Huynh, Cong Phuoc, Wang, Chien-Yi, Vesdapunt, Noranart, Stojanov, Stefan, Hariharan, Bharath, Obiednikov, Oleksandr, Zhou, Ning

