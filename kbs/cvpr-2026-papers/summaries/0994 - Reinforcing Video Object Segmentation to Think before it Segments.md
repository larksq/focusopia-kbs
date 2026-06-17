---
doc_type: short
full_text: sources/0994 - Reinforcing Video Object Segmentation to Think before it Segments.md
---

# 0994. Reinforcing Video Object Segmentation to Think before it Segments

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reinforcing Video Object Segmentation to Think before it Segments
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gong_Reinforcing_Video_Object_Segmentation_to_Think_before_it_Segments_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gong_Reinforcing_Video_Object_Segmentation_to_Think_before_it_Segments_CVPR_2026_paper.pdf

## Abstract-backed summary

Video reasoning segmentation (VRS) endeavors to delineate referred objects in videos guided by
implicit instructions that encapsulate human intent and temporal logic. Previous approaches leverage
large vision language models (LVLMs) to encode object semantics into \SEG tokens for mask
prediction. However, this paradigm suffers from limited interpretability during inference and
suboptimal performance due to inadequate spatiotemporal reasoning. Drawing inspiration from seminal
breakthroughs in reinforcement learning, we introduce Veason-R1, a specialized LVLM for VRS that
emphasizes structured reasoning in segmentation. Veason-R1 is trained through Group Relative Policy
Optimization (GRPO) augmented with Chain-of-Thought (CoT) initialization. To begin with, we curate
high-quality CoT training data to instill structured reasoning trajectories, bridging video-level
semantics and frame-level spatial grounding, yielding the supervised fine-tuned model Veason-SFT.
Subsequently, GRPO fine-tuning encourages efficient exploration of the reasoning space by optimizing
reasoning chains. To this end, we incorporate a holistic reward mechanism that synergistically
enhances spatial alignment and temporal consistency, bolstering keyframe localization and
fine-grained grounding. Comprehensive empirical evaluations demonstrate that Veason-R1 achieves
state-of-the-art performance on multiple benchmarks, surpassing prior art by significant margins
(e.g., +1.3 \mathcal J &\mathcal F in ReVOS and +10.0 \mathcal J &\mathcal F in ReasonVOS), while
exhibiting robustness to hallucinations (+8.8 \mathcal R ).

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/reasoning-segmentation|Reasoning Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/video-reasoning|Video Reasoning]]

## Source note

- [[sources/0994 - Reinforcing Video Object Segmentation to Think before it Segments]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gong, Sitong, Zhuge, Yunzhi, Zhang, Lu, Yu, Jiazuo, Zhang, Pingping, Jia, Xu, Lu, Huchuan

