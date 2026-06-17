---
doc_type: source
venue: CVPR 2026
paper_index: 627
---

# 0627. Exploring the Underwater World Segmentation without Extra Training

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Exploring_the_Underwater_World_Segmentation_without_Extra_Training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Exploring_the_Underwater_World_Segmentation_without_Extra_Training_CVPR_2026_paper.pdf
- Authors: Li, Bingyu, Huo, Tao, Zhang, Da, Zhao, Zhiyuan, Gao, Junyu, Li, Xuelong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0627 - Exploring the Underwater World Segmentation without Extra Training]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Accurate segmentation of marine organisms is vital for biodiversity monitoring and ecological
assessment, yet existing datasets and models remain largely limited to terrestrial scenes. To bridge
this gap, we introduce **AquaOV255**, the first large-scale and fine-grained underwater segmentation
dataset containing 255 categories and over 20K images, covering diverse marine organisms and
man-made objects for open-vocabulary evaluation. Furthermore, we establish the first underwater
open-vocabulary segmentation benchmark, **UOVSBench**, by integrating AquaOV255 with five additional
underwater datasets to enable comprehensive cross-domain evaluation. Alongside, we present
**Earth2Ocean**, a training-free open-vocabulary segmentation framework that transfers terrestrial
vision-language models (VLMs) to underwater domains without any additional underwater training.
Earth2Ocean consists of two core components: a Geometric-guided Visual Mask Generator (**GMG**) that
refines visual features via self-similarity geometric priors for local structure perception, and a
Category-visual Semantic Alignment(**CSA**) module that enhances text embeddings through multimodal
large language model reasoning and scene-aware template construction. Extensive experiments on the
UOVSBench benchmark demonstrate that Earth2Ocean achieves over 6+ mIoU improvement on average while
maintaining efficient inference.

