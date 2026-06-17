---
doc_type: source
venue: CVPR 2026
paper_index: 2913
---

# 2913. SPOT: Spatiotemporal Prompt Optimization for Motion-Stabilized MLLM-Guided Video Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fan_SPOT_Spatiotemporal_Prompt_Optimization_for_Motion-Stabilized_MLLM-Guided_Video_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fan_SPOT_Spatiotemporal_Prompt_Optimization_for_Motion-Stabilized_MLLM-Guided_Video_Segmentation_CVPR_2026_paper.pdf
- Authors: Fan, Jiayi, Qin, Zheyun, Xi, Xiaoming, Nie, Xiushan, Yin, Yilong
- Local PDF: not downloaded

## Linked summary

- [[summaries/2913 - SPOT - Spatiotemporal Prompt Optimization for Motion-Stabilized MLLM-Guided Video Segmentation]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/video-understanding|Video Understanding]]

## Abstract

The synergistic framework of multimodal large language models (MLLMs) and vision foundation models
demonstrates exceptional performance in image understanding tasks, yet encounters severe temporal
inconsistency challenges in video segmentation scenarios. Existing methods predominantly rely on
MLLMs trained on static images to generate per-frame segmentation prompts, neglecting the physical
continuity of video motion. This paper posits that performance limitations in video understanding
tasks from inadequate constraints on model output behavior. Consequently, we propose a
spatiotemporal co-optimization mechanism that achieves temporally consistent video segmentation
solely by constraining MLLM output behavior, eliminating the need for large-scale video pretraining
or complex architectural modifications. Our method features two complementary mechanisms: a Brownian
bridge loss that models object trajectories as endpoint-constrained Gaussian processes to ensure
temporal smoothness, and a geometry-aware prompt quality loss that enforces spatial consistency with
target structures. Experiments on referring expression video segmentation and reasoning video
segmentation tasks demonstrate that our method significantly surpasses state-of-the-art techniques
on the Ref-YouTube-VOS, Ref-DAVIS-2017, MeVIS, A2d-Sentences, JHMDB-Sentences and ReVOS benchmarks.
This work establishes that explicit modeling of physical world constraints can unlock the full
potential of statically trained foundation models in dynamic visual understanding tasks.

