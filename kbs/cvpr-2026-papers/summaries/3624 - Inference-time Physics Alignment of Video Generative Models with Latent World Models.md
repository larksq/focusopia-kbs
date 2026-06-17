---
doc_type: short
full_text: sources/3624 - Inference-time Physics Alignment of Video Generative Models with Latent World Models.md
---

# 3624. Inference-time Physics Alignment of Video Generative Models with Latent World Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Inference-time Physics Alignment of Video Generative Models with Latent World Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yuan_Inference-time_Physics_Alignment_of_Video_Generative_Models_with_Latent_World_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yuan_Inference-time_Physics_Alignment_of_Video_Generative_Models_with_Latent_World_CVPR_2026_paper.pdf

## Abstract-backed summary

State-of-the-art video generative models produce promising visual content yet often violate basic
physics principles, limiting their utility. While some attribute this deficiency to insufficient
physics understanding from pre-training, we find that the shortfall in physics plausibility also
stems from suboptimal inference strategies. We therefore introduce WMReward and treat improving
physics plausibility of video generation as an inference-time alignment problem. In particular, we
leverage the strong physics prior of a latent world model (here, VJEPA-2) as a reward to search and
steer multiple candidate denoising trajectories, enabling scaling test-time compute for better
generation performance. Empirically, our approach substantially improves physics plausibility across
image-conditioned, multiframe-conditioned, and text-conditioned generation settings, with validation
from human preference study. Notably, in the ICCV 2025 Perception Test PhysicsIQ Challenge, we
achieve a final score of 62.64%, winning first place and outperforming the previous state of the art
by 7.42%. Our work demonstrates the viability of using latent world models to improve physics
plausibility of video generation, beyond this specific instantiation or parameterization.

## Key concepts

- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/3624 - Inference-time Physics Alignment of Video Generative Models with Latent World Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yuan, Jianhao, Zhang, Xiaofeng, Friedrich, Felix, Beltran-Velez, Nicolas, Hall, Melissa, Askari-Hemmat, Reyhane, Han, Xiaochuang, Ballas, Nicolas, Drozdzal, Michal, Romero-Soriano, Adriana

