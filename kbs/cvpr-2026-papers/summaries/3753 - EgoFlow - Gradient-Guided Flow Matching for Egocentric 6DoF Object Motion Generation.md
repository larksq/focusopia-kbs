---
doc_type: short
full_text: sources/3753 - EgoFlow - Gradient-Guided Flow Matching for Egocentric 6DoF Object Motion Generation.md
---

# 3753. EgoFlow: Gradient-Guided Flow Matching for Egocentric 6DoF Object Motion Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** EgoFlow: Gradient-Guided Flow Matching for Egocentric 6DoF Object Motion Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Saroha_EgoFlow_Gradient-Guided_Flow_Matching_for_Egocentric_6DoF_Object_Motion_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Saroha_EgoFlow_Gradient-Guided_Flow_Matching_for_Egocentric_6DoF_Object_Motion_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding and predicting object motion from egocentric video is fundamental to embodied
perception and interaction. However, generating physically consistent 6DoF trajectories remains
challenging due to occlusions, fast motion, and the lack of explicit physical reasoning in existing
generative models. We present EgoFlow, a flow-matching framework that synthesizes realistic and
physically plausible trajectories conditioned on multimodal egocentric observations. EgoFlow employs
a hybrid Mamba-Transformer-Perceiver architecture to jointly model temporal dynamics, scene
geometry, and semantic intent, while a gradient-guided inference process enforces differentiable
physical constraints such as collision avoidance and motion smoothness. This combination yields
coherent and controllable motion generation without post-hoc filtering or additional supervision.
Experiments on HD-EPIC, EgoExo4D, and HOT3D show that EgoFlow outperforms diffusion-based and
transformer baselines in accuracy, generalization, and physical realism, reducing collision rates by
up to 79%, and strong generalization to unseen scenes. Our results highlight the promise of
flow-based generative modeling for scalable and physically grounded egocentric motion understanding.
Project page: https://abhi-rf.github.io/egoflow/

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3753 - EgoFlow - Gradient-Guided Flow Matching for Egocentric 6DoF Object Motion Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Saroha, Abhishek, Zeng, Huajian, Zuo, Xingxing, Cremers, Daniel, Wang, Xi

