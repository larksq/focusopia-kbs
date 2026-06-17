---
doc_type: short
full_text: sources/0186 - Condensed Test-Time Adaptation of VLMs for Action Recognition.md
---

# 0186. Condensed Test-Time Adaptation of VLMs for Action Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Condensed Test-Time Adaptation of VLMs for Action Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ge_Condensed_Test-Time_Adaptation_of_VLMs_for_Action_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ge_Condensed_Test-Time_Adaptation_of_VLMs_for_Action_Recognition_CVPR_2026_paper.pdf

## Abstract-backed summary

Test-time adaptation for video understanding, which enables vision-language models (VLMs) to
generalize to downstream tasks such as action recognition, has demonstrated substantial value in
real-world applications. Existing memory-based methods typically build a visual cache from
high-confidence test videos and perform inference via a two-step modality mapping chain, i.e.,
vision-vision and vision-text. However, due to the asymmetry of the two mappings, the chain exhibits
non-transitivity, hindering the generalization of VLMs. To this end, we propose a novel
training-free Condensed Dynamic Adapter ConDA for action recognition, which leverages vision-text
alignment to guide vision-vision alignment. It first selects semantic patches based on the semantic
activation probability obtained from the vision-text alignment (Probability-based Semantic Patch
Selection, PSPS), and then adaptively constructs spatial-temporal video tubes based on patch-level
visual similarity (Adaptive Tube Construction, ATC). We conduct extensive experiments on seven
benchmarks with different backbones and baselines. The quantitative results demonstrate that ConDA
is compatible with arbitrary VLM and generalizes well across complex scenarios, such as long-term
and egocentric scenarios. In addition, qualitative analyses showcase the interpretability of ConDA
in terms of capturing semantic cues.

## Key concepts

- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0186 - Condensed Test-Time Adaptation of VLMs for Action Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ge, Wenxuan, Qu, Hongyu, Yan, Rui, Xie, Guo-Sen, Yao, Yazhou, Shu, Xiangbo, Tang, Jinhui

