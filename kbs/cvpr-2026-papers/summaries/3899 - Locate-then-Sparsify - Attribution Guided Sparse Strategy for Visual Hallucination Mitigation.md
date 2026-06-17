---
doc_type: short
full_text: sources/3899 - Locate-then-Sparsify - Attribution Guided Sparse Strategy for Visual Hallucination Mitigation.md
---

# 3899. Locate-then-Sparsify: Attribution Guided Sparse Strategy for Visual Hallucination Mitigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Locate-then-Sparsify: Attribution Guided Sparse Strategy for Visual Hallucination Mitigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dang_Locate-then-Sparsify_Attribution_Guided_Sparse_Strategy_for_Visual_Hallucination_Mitigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dang_Locate-then-Sparsify_Attribution_Guided_Sparse_Strategy_for_Visual_Hallucination_Mitigation_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite the significant advancements in Large Vision-Language Models (LVLMs), their tendency to
generate hallucinations undermines reliability and restricts broader practical deployment. Among the
hallucination mitigation methods, feature steering emerges as a promising approach that reduces
erroneous outputs in LVLMs without increasing inference costs. However, current methods apply
uniform feature steering across all layers. This heuristic strategy ignores inter-layer differences,
potentially disrupting layers unrelated to hallucinations and ultimately leading to performance
degradation on general tasks. In this paper, we propose Locate-Then-Sparsify for Feature Steering
(LTS-FS), a plug-and-play framework which controls the steering intensity according to the
hallucination relevance of each layer. We first construct a dataset comprising token-level and
sentence-level hallucination cases. Based on this dataset, we introduce an attribution method based
on causal interventions to quantify the hallucination relevance of each layer. With the attribution
scores across layers, we propose a layerwise strategy that converts these scores into feature
steering intensities for individual layers, enabling more precise adjustments specifically on
hallucination-relevant layers. Extensive experiments across multiple LVLMs and benchmarks
demonstrate that LTS-FS effectively mitigates hallucination while preserving strong performance.
Codes are available at https://github.com/huttersadan/LTS-FS.

## Key concepts

- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3899 - Locate-then-Sparsify - Attribution Guided Sparse Strategy for Visual Hallucination Mitigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dang, Tiantian, Bi, Chao, Shen, Shufan, Liu, Jinzhe, Huang, Qingming, Wang, Shuhui

