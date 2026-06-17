---
doc_type: short
full_text: sources/3893 - EagleVision - A Dual-Stage Framework with BEV-grounding-based Chain-of-Thought for Spatial Intelligence.md
---

# 3893. EagleVision: A Dual-Stage Framework with BEV-grounding-based Chain-of-Thought for Spatial Intelligence

**Source type:** CVPR 2026 accepted paper
**Paper title:** EagleVision: A Dual-Stage Framework with BEV-grounding-based Chain-of-Thought for Spatial Intelligence
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wan_EagleVision_A_Dual-Stage_Framework_with_BEV-grounding-based_Chain-of-Thought_for_Spatial_Intelligence_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wan_EagleVision_A_Dual-Stage_Framework_with_BEV-grounding-based_Chain-of-Thought_for_Spatial_Intelligence_CVPR_2026_paper.pdf

## Abstract-backed summary

Video-based spatial reasoning -- such as estimating distances, judging directions, or understanding
layouts from multiple views -- requires selecting informative frames and, when needed, actively
seeking additional viewpoints during inference. Existing multimodal large language models (MLLMs)
consume a fixed set of uniformly sampled frames and cannot request new views once reasoning begins,
often missing the geometric cues necessary for reliable spatial judgments. We present EagleVision, a
dual-stage framework that combines geometry-aware frame selection with active, Bird's-Eye-View
(BEV)-grounded reasoning. In the first stage (macro perception), a semantics-perspective-fusion
determinantal point process (SPF-DPP) selects a compact set of keyframes that jointly maximize
semantic relevance and viewpoint diversity under a fixed token budget. In the second stage (micro
verification), the model performs iterative spatial Chain-of-Thought: at each step it can either
reason in text or predict a pose on the BEV plane to retrieve the nearest real frame, forming a
closed-loop hypothesize-look-verify cycle. The querying policy is trained purely via reinforcement
learning with a spatial grounding reward, requiring no human-annotated reasoning traces. On
VSI-Bench and SQA3D, EagleVision achieves state-of-the-art performance among open-source
vision-language models.

## Key concepts

- [[concepts/bird-s-eye-view-perception|Bird's-Eye View Perception]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/spatial-intelligence|Spatial Intelligence]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/3893 - EagleVision - A Dual-Stage Framework with BEV-grounding-based Chain-of-Thought for Spatial Intelligence]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wan, Jiaxu, Wang, Xu, Xie, Mengwei, Zhang, Hang, Xu, Mu, Han, Yang, Yuan, Ding, Zhang, Hong, Yang, Yifan

