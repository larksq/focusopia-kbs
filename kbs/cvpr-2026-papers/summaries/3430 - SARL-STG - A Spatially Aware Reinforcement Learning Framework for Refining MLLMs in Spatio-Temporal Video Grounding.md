---
doc_type: short
full_text: sources/3430 - SARL-STG - A Spatially Aware Reinforcement Learning Framework for Refining MLLMs in Spatio-Temporal Video Grounding.md
---

# 3430. SARL-STG: A Spatially Aware Reinforcement Learning Framework for Refining MLLMs in Spatio-Temporal Video Grounding

**Source type:** CVPR 2026 accepted paper
**Paper title:** SARL-STG: A Spatially Aware Reinforcement Learning Framework for Refining MLLMs in Spatio-Temporal Video Grounding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_SARL-STG_A_Spatially_Aware_Reinforcement_Learning_Framework_for_Refining_MLLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_SARL-STG_A_Spatially_Aware_Reinforcement_Learning_Framework_for_Refining_MLLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Spatio-Temporal Video Grounding (STVG) requires models to localize objects both spatially and
temporally. Despite recent progress, existing methods struggle with complex and fine-grained spatial
semantics in language descriptions, leading to error propagation from temporal to spatial grounding
stages. We attribute this limitation to the lack of iterative refinement between temporal and
spatial predictions. To address these challenges, we propose SARL-STG, the first RL-based framework
for STVG. It progressively refines spatio-temporal grounding through multi-stage training with
dynamic interaction between temporal and spatial modules. Specifically, SARL-STG contains: (1) a
unified architecture that seamlessly integrates a pretrained MLLM for temporal reasoning with an
open-vocabulary detector for spatial localization, (2) a hierarchical RL training strategy that
progresses from coarse temporal to fine-grained spatio-temporal optimization, and (3) a spatial
knowledge-injected reward mechanism that uses spatial grounding quality as discriminative signals
for temporal refinement. To facilitate training at scale, we also construct STVG-Wild, a large-scale
dataset with diverse spatio-temporal annotations. Experiments demonstrate that our method achieves
state-of-the-art performance on multiple benchmarks (HCSTVG, VidSTG, Charades-STA, etc.),
significantly reducing error accumulation and enhancing both temporal and spatial grounding
accuracy.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/3430 - SARL-STG - A Spatially Aware Reinforcement Learning Framework for Refining MLLMs in Spatio-Temporal Video Grounding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Hong, Xu, Xiangkai, Zhong, Bin, Yin, Junjie, Kang, Fangyu, Xu, Yutong, Dong, Xiugang, Gao, Xurui, Zhang, Min-Ling

