---
doc_type: short
full_text: sources/3984 - PHANTOM - Physics-Infused Video Generation via Joint Modeling of Visual and Latent Physical Dynamics.md
---

# 3984. PHANTOM: Physics-Infused Video Generation via Joint Modeling of Visual and Latent Physical Dynamics

**Source type:** CVPR 2026 accepted paper
**Paper title:** PHANTOM: Physics-Infused Video Generation via Joint Modeling of Visual and Latent Physical Dynamics
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shen_PHANTOM_Physics-Infused_Video_Generation_via_Joint_Modeling_of_Visual_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shen_PHANTOM_Physics-Infused_Video_Generation_via_Joint_Modeling_of_Visual_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in generative video modeling, driven by large-scale datasets and powerful
architectures, have yielded remarkable visual realism. However, emerging evidence suggests that
simply scaling data and model size does not endow these systems with an understanding of the
underlying physical laws that govern real-world dynamics. Existing approaches often fail to capture
or enforce such physical consistency, resulting in unrealistic motion and dynamics.In this work, we
investigate whether integrating the inference of latent physical properties directly into the video
generation process can equip models with the ability to produce physically plausible videos. To this
end, we propose PHANTOM, a Physics-Infused Video Generation model that jointly models the visual
content and latent physical dynamics. Conditioned on observed video frames and inferred physical
states, PHANTOM jointly predicts latent physical dynamics and generates future video frames.PHANTOM
leverages a physics-aware video representation that serves as an abstract yet informative embedding
of the underlying physics, facilitating the joint prediction of physical dynamics alongside video
content without requiring an explicit specification of a complex set of physical dynamics and
properties. By integrating the inference of physical-aware video representation directly into the
video generation process, PHANTOM produces video sequences that are both visually realistic and
physically consistent.Quantitative and qualitative results on both standard video generation and
physics-aware benchmarks demonstrate that PHANTOM not only outperforms existing methods in terms of
adherence to physical dynamics but also delivers competitive perceptual fidelity.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3984 - PHANTOM - Physics-Infused Video Generation via Joint Modeling of Visual and Latent Physical Dynamics]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shen, Ying, Xiong, Jerry, Yu, Tianjiao, Lourentzou, Ismini

