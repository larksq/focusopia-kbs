---
doc_type: source
venue: CVPR 2026
paper_index: 2067
---

# 2067. Revisiting Visual Corruptions in LVLMs: A Shape-Texture Perspective on Model Failures

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qiu_Revisiting_Visual_Corruptions_in_LVLMs_A_Shape-Texture_Perspective_on_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qiu_Revisiting_Visual_Corruptions_in_LVLMs_A_Shape-Texture_Perspective_on_Model_CVPR_2026_paper.pdf
- Authors: Qiu, Xinkuan, Kan, Meina, He, Zhenliang, Zhou, Yongbin, Shan, Shiguang
- Local PDF: not downloaded

## Linked summary

- [[summaries/2067 - Revisiting Visual Corruptions in LVLMs - A Shape-Texture Perspective on Model Failures]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Abstract

Large vision-language models (LVLMs) are highly vulnerable to visual corruptions, substantially
compromising their reliability and limiting real-world deployment. Prior work has attributed this
degradation primarily to insufficient visual grounding and overreliance on language priors. However,
these explanations often overlook the heterogeneous nature of corruptions, which perturb model
perception in fundamentally different ways. We revisit this problem from a corruption-centric
perspective and show that diverse corruptions can be organized along two complementary perceptual
dimensions--shape and texture--which induce distinct failure modes. To address them, we propose
Shape-Texture Dual-Path Contrastive Decoding (ST-CD), a training-free inference framework that
constructs complementary contrastive views to diagnose and correct shape- and texture-induced biases
through adaptive fusion. Experiments across multiple LVLMs and robustness benchmarks demonstrate
that ST-CD consistently improves robustness under heterogeneous corruptions, suggesting that
leveraging the complementarity between shape and texture provides a general and effective principle
for building robust multimodal models.

