---
doc_type: short
full_text: sources/0231 - PhysVid - Physics Aware Local Conditioning for Generative Video Models.md
---

# 0231. PhysVid: Physics Aware Local Conditioning for Generative Video Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** PhysVid: Physics Aware Local Conditioning for Generative Video Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pathak_PhysVid_Physics_Aware_Local_Conditioning_for_Generative_Video_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pathak_PhysVid_Physics_Aware_Local_Conditioning_for_Generative_Video_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Generative video models achieve high visual fidelity but often violate basic physical principles,
limiting reliability in real-world settings. Prior attempts to inject physics rely on conditioning:
frame-level signals are domain-specific and short-horizon, while global text prompts are coarse and
noisy, missing fine-grained dynamics. We present PhysVid, a physics-aware local conditioning scheme
that operates over temporally contiguous chunks of frames. Each chunk is annotated with
physics-grounded descriptions of states, interactions, and constraints, which are fused with the
global prompt via chunk-aware cross-attention during training. At inference, we introduce negative
physics prompts (descriptions of locally relevant law violations) to steer generation away from
implausible trajectories. On VideoPhy, PhysVid improves physical commonsense scores by ~ 33% over
baseline video generators, and by up to ~ 8% on VideoPhy2. These results show that local,
physics-aware guidance substantially increases physical plausibility in generative video and marks a
step toward physics-grounded video models.

## Key concepts

- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0231 - PhysVid - Physics Aware Local Conditioning for Generative Video Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pathak, Saurabh, Arani, Elahe, Pechenizkiy, Mykola, Zonooz, Bahram

