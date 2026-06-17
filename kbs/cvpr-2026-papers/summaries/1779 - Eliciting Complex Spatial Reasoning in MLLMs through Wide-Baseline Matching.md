---
doc_type: short
full_text: sources/1779 - Eliciting Complex Spatial Reasoning in MLLMs through Wide-Baseline Matching.md
---

# 1779. Eliciting Complex Spatial Reasoning in MLLMs through Wide-Baseline Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** Eliciting Complex Spatial Reasoning in MLLMs through Wide-Baseline Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhong_Eliciting_Complex_Spatial_Reasoning_in_MLLMs_through_Wide-Baseline_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhong_Eliciting_Complex_Spatial_Reasoning_in_MLLMs_through_Wide-Baseline_Matching_CVPR_2026_paper.pdf

## Abstract-backed summary

Wide-baseline matching (WBM) requires integrating geometric understanding, viewpoint changes,
fine-grained perception, and occlusion reasoning, making it a challenging testbed for spatial
reasoning in multimodal large language models (MLLMs) deployed in physical environments. However,
current MLLMs lack systematic evaluation and training frameworks for these capabilities. We
introduce ReasonMatch-Bench, a benchmark stratified by viewpoint displacement and matching
granularity across indoor, outdoor, and object-centric scenarios, and show that current MLLMs still
struggle with fine-grained wide-baseline correspondence: on a difficult 90-sample subset, human
annotators achieve 84.0 F1, while the best existing baseline reaches 37.2. To bridge this gap, we
build a scalable data-generation pipeline that automatically extracts wide-baseline view pairs from
large-scale video-3D corpora, including RGB-D videos and SfM reconstructions, yielding diverse and
verifiable supervision. We further propose Dynamic Correspondence Reinforcement Learning (DCRL),
which combines Image-Level Viewpoint Progression and Point-Level Correspondence Curriculum to
improve WBM training through verifiable rewards without explicit CoT supervision. Extensive
experiments show that DCRL substantially improves ReasonMatch-Bench and transfers to related spatial
benchmarks, while maintaining general visual understanding performance with modest gains on several
benchmarks.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/1779 - Eliciting Complex Spatial Reasoning in MLLMs through Wide-Baseline Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhong, Hao, Zhu, Muzhi, Zeng, Shenyan, Li, Anzhou, Chen, Cong, Geng, Hua, Shi, Duochao, Ye, Wentao, Lin, Tao, Chen, Hao, Shen, Chunhua

