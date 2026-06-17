---
doc_type: short
full_text: sources/0007 - GT-SVJ - Generative-Transformer-Based Self-Supervised Video Judge For Efficient Video Reward Modeling.md
---

# 0007. GT-SVJ: Generative-Transformer-Based Self-Supervised Video Judge For Efficient Video Reward Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** GT-SVJ: Generative-Transformer-Based Self-Supervised Video Judge For Efficient Video Reward Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shekhar_GT-SVJ_Generative-Transformer-Based_Self-Supervised_Video_Judge_For_Efficient_Video_Reward_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shekhar_GT-SVJ_Generative-Transformer-Based_Self-Supervised_Video_Judge_For_Efficient_Video_Reward_Modeling_CVPR_2026_paper.pdf

## Abstract-backed summary

Aligning video generative models with human preferences remains challenging: current approaches rely
on Vision-Language Models (VLMs) for reward modeling, but these models struggle to capture subtle
temporal dynamics. We propose a fundamentally different approach: repurposing video generative
models, which are inherently designed to model temporal structure, as reward models. We present the
Generative-Transformer-based Self-Supervised Video Judge (\modelname), a novel evaluation model that
transforms state-of-the-art video generation models into powerful temporally-aware reward models.
Our key insight is that generative models can be reformulated as energy-based models (EBMs) that
assign low energy to high-quality videos and high energy to degraded ones, enabling them to
discriminate video quality with remarkable precision when trained via contrastive objectives. To
prevent the model from exploiting superficial differences between real and generated videos, we
design challenging synthetic negative videos through controlled latent-space perturbations: temporal
slicing, feature swapping, and frame shuffling, which simulate realistic but subtle visual
degradations. This forces the model to learn meaningful spatiotemporal features rather than trivial
artifacts. \modelname achieves state-of-the-art performance on GenAI-Bench and MonteBench using only
30K human-annotations: 6xto 65xfewer than existing VLM-based approaches.

## Key concepts

- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-representation-learning|Video Representation Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0007 - GT-SVJ - Generative-Transformer-Based Self-Supervised Video Judge For Efficient Video Reward Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shekhar, Shivanshu, Bhattacharya, Uttaran, Addanki, Raghavendra, Tanjim, Mehrab, Sarkhel, Somdeb, Zhang, Tong

