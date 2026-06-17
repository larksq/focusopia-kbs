---
doc_type: short
full_text: sources/3668 - Video-as-Answer - Predict and Generate Next Video Event with Joint-GRPO.md
---

# 3668. Video-as-Answer: Predict and Generate Next Video Event with Joint-GRPO

**Source type:** CVPR 2026 accepted paper
**Paper title:** Video-as-Answer: Predict and Generate Next Video Event with Joint-GRPO
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cheng_Video-as-Answer_Predict_and_Generate_Next_Video_Event_with_Joint-GRPO_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cheng_Video-as-Answer_Predict_and_Generate_Next_Video_Event_with_Joint-GRPO_CVPR_2026_paper.pdf

## Abstract-backed summary

While language models have become impactful in many real-world applications, video generation
remains largely confined to entertainment. Motivated by video's inherent capacity to demonstrate
physical-world information that is difficult to convey through language alone (e.g., imagine
teaching someone to tie a tie using only text), we identify an underutilized opportunity to extend
video as a new answer modality for Next-Event Prediction (NEP), formalized as Video-Next-Event
Prediction (VNEP). While the established NEP task takes a video with a procedural or predictive
question as input to predict the next event in text, VNEP requires dynamic video responses. This
shift from telling to showing unlocks more intuitive and customized answers for procedural learning
and creative exploration. However, this task remains challenging for existing models, as it demands
an understanding of multimodal input, instruction-conditioned reasoning, and the generation of video
with visual and semantic consistency. To address this, we introduce VANS, a model that leverages
reinforcement learning to align a Vision-Language Model (VLM) with a Video Diffusion Model (VDM) for
VNEP. The core of VANS is our proposed Joint-GRPO that orchestrates the VLM and VDM to function as a
unit. Driven by a shared reward on their respective output, it optimizes the VLM to produce captions
that are both accurate and friendly to visualize, while guiding the VDM to generate videos that are
faithful to these captions and the input visual context. To enable this learning, we craft
VANS-Data-100K, a dedicated dataset for the VNEP task. Experiments on procedural and predictive
benchmarks demonstrate that VANS achieves state-of-the-art performance in both video event
prediction and visualization.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3668 - Video-as-Answer - Predict and Generate Next Video Event with Joint-GRPO]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cheng, Junhao, Hou, Liang, Tao, Xin, Liao, Jing

