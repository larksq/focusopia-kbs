---
doc_type: short
full_text: sources/1413 - Fast Reasoning Segmentation for Images and Videos.md
---

# 1413. Fast Reasoning Segmentation for Images and Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fast Reasoning Segmentation for Images and Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shen_Fast_Reasoning_Segmentation_for_Images_and_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shen_Fast_Reasoning_Segmentation_for_Images_and_Videos_CVPR_2026_paper.pdf

## Abstract-backed summary

Reasoning segmentation enables open-set object segmentation via implicit text queries, therefore
serving as a foundation for embodied agents that should operate autonomously in real-world
environments. However, existing methods for reasoning segmentation require multimodal large language
models with billions of parameters that exceed the computational capabilities of edge devices that
typically deploy the embodied AI systems. Distillation offers a pathway to compress these models
while preserving their capabilities. Yet, existing distillation approaches fail to transfer the
multi-step reasoning capabilities that reasoning segmentation demands, as they focus on matching
output predictions and intermediate features rather than preserving reasoning chains. The emerging
paradigm of reasoning over digital twin representations presents an opportunity for more effective
distillation by re-framing the problem. Consequently, we propose FastReasonSeg, which employs
digital twin representations that decouple perception from reasoning to enable more effective
distillation. Our distillation scheme first relies on supervised fine-tuning on teacher-generated
reasoning chains. Then it is followed by reinforcement fine-tuning with joint rewards evaluating
both segmentation accuracy and reasoning quality alignment. Experiments on two video (JiTBench,
RVTBench) and two image benchmarks (ReasonSeg, LLM-Seg40K) demonstrate that our FastReasonSeg
achieves state-of-the-art reasoning segmentation performance. Moreover, the distilled 0.6B variant
outperforms models with 20 times more parameters while achieving 7.79 FPS throughput with only 2.1GB
memory consumption. This efficiency enables deployment in resource-constrained environments to
enable real-time reasoning segmentation.

## Key concepts

- [[concepts/embodied-ai|Embodied AI]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/reasoning-segmentation|Reasoning Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1413 - Fast Reasoning Segmentation for Images and Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shen, Yiqing, Unberath, Mathias

