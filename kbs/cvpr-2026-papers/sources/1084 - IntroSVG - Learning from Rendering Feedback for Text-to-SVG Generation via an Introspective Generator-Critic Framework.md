---
doc_type: source
venue: CVPR 2026
paper_index: 1084
---

# 1084. IntroSVG: Learning from Rendering Feedback for Text-to-SVG Generation via an Introspective Generator-Critic Framework

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_IntroSVG_Learning_from_Rendering_Feedback_for_Text-to-SVG_Generation_via_an_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_IntroSVG_Learning_from_Rendering_Feedback_for_Text-to-SVG_Generation_via_an_CVPR_2026_paper.pdf
- Authors: Wang, Feiyu, Yang, Jiayuan, Zhao, Zhiyuan, Zhang, Da, Li, Bingyu, Liu, Peng, Gao, Junyu
- Local PDF: not downloaded

## Linked summary

- [[summaries/1084 - IntroSVG - Learning from Rendering Feedback for Text-to-SVG Generation via an Introspective Generator-Critic Framework]]

## Concepts

- [[concepts/image-vectorization|Image Vectorization]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Scalable Vector Graphics (SVG) are central to digital design due to their inherent scalability and
editability. Despite significant advancements in content generation enabled by Visual Language
Models (VLMs), existing text-to-SVG generation methods are limited by a core challenge: the
autoregressive training process does not incorporate visual perception of the final rendered image,
which fundamentally constrains generation quality. To address this limitation, we propose an
Introspective SVG Generation Framework (IntroSVG). At its core, the framework instantiates a unified
VLM that operates in a closed loop, assuming dual roles of both generator and critic. Specifically,
through Supervised Fine-Tuning (SFT), the model learns to draft SVGs and to provide feedback on
their rendered outputs; moreover, we systematically convert early-stage failures into high-quality
error-correction training data, thereby enhancing model robustness. Subsequently, we leverage a
high-capacity teacher VLM to construct a preference dataset and further align the generator's policy
through Direct Preference Optimization (DPO). During inference, the optimized generator and critic
operate collaboratively in an iterative "generate-review-refine" cycle, starting from imperfect
intermediate drafts to autonomously improve output quality. Experimental results demonstrate that
our method achieves state-of-the-art performance across several key evaluation metrics, generating
SVGs with more complex structures, stronger semantic alignment, and greater editability. These
results corroborate the effectiveness of incorporating explicit visual feedback into the generation
loop.

