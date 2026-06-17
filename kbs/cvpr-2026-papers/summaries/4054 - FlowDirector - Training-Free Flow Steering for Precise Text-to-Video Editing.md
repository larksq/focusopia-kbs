---
doc_type: short
full_text: sources/4054 - FlowDirector - Training-Free Flow Steering for Precise Text-to-Video Editing.md
---

# 4054. FlowDirector: Training-Free Flow Steering for Precise Text-to-Video Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlowDirector: Training-Free Flow Steering for Precise Text-to-Video Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_FlowDirector_Training-Free_Flow_Steering_for_Precise_Text-to-Video_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_FlowDirector_Training-Free_Flow_Steering_for_Precise_Text-to-Video_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-driven video editing aims to modify video content based on natural language instructions. While
recent training-free methods have leveraged pretrained diffusion models, they often rely on an
inversion-editing paradigm. This paradigm maps the video to a latent space before editing. However,
the inversion process is not perfectly accurate, often compromising appearance fidelity and motion
consistency. To address this, we introduce FlowDirector, a novel training-free and inversion-free
video editing framework. Our framework models the editing process as a direct evolution in the data
space. It guides the video to transition smoothly along its inherent spatio-temporal manifold using
an ordinary differential equation (ODE), thereby avoiding the inaccurate inversion step. From this
foundation, we introduce three flow correction strategies for appearance, motion, and stability: 1)
Direction-aware flow correction amplifies components that oppose the source direction and removes
irrelevant terms, breaking conservative streamlines and enabling stronger structural and textural
changes. 2) Motion-appearance decoupling optimizes motion agreement as an energy term at each
timestep, significantly improving consistency and motion transfer. 3) Differential averaging
guidance strategy leverages differences among multiple candidate flows to approximate a low variance
regime at low cost, suppressing artifacts and stabilizing the trajectory. Extensive experiments
across various editing tasks and benchmarks demonstrate that FlowDirector achieves state-of-the-art
performance in instruction following, temporal consistency, and background preservation,
establishing an efficient new paradigm for coherent video editing without inversion.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-editing|Video Editing]]

## Source note

- [[sources/4054 - FlowDirector - Training-Free Flow Steering for Precise Text-to-Video Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Guangzhao, Yang, Yanming, Song, Chenxi, Liu, Xiaohong, Zhang, Chi

