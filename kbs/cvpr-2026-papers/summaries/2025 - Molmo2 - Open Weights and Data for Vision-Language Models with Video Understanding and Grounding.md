---
doc_type: short
full_text: sources/2025 - Molmo2 - Open Weights and Data for Vision-Language Models with Video Understanding and Grounding.md
---

# 2025. Molmo2: Open Weights and Data for Vision-Language Models with Video Understanding and Grounding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Molmo2: Open Weights and Data for Vision-Language Models with Video Understanding and Grounding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Clark_Molmo2_Open_Weights_and_Data_for_Vision-Language_Models_with_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Clark_Molmo2_Open_Weights_and_Data_for_Vision-Language_Models_with_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Today's strongest video-language models (VLMs) remain proprietary, and the strongest open-weight
models often rely on synthetic data from proprietary VLMs and do not disclose their training data or
recipe. As a result, the open-source community lacks the foundations needed to improve on the
state-of-the-art video (and image) language models. Crucially, many downstream applications require
grounding--either by pointing or by tracking in pixels. Even proprietary models lack this
capability. We present Molmo2, a new family of VLMs that are state-of-the-art among open-source
models and demonstrate exceptional new capabilities in point-driven grounding in single image,
multi-image, and video tasks. Our key contribution is a collection of 7 new video datasets and 2
multi-image datasets, including a dataset of highly detailed video captions for pre-training, a
free-form video Q&A dataset for fine-tuning, a new object tracking dataset with complex queries, and
an innovative new video pointing dataset, all collected without the use of closed VLMs. We also
present a training recipe for this data utilizing an efficient packing and message-tree encoding
scheme, and show bi-directional attention on vision tokens and a novel token-weight strategy
improves performance. Our best-in-class 8B model outperforms others in the class of open weight and
data models on short videos, counting, and captioning, and is competitive on long-videos. On
video-grounding Molmo2 significantly outperforms existing open-weight models like Qwen3-VL (35.5 vs
29.6 accuracy on video counting) and surpasses proprietary models like Gemini 3 Pro on some tasks
(38.4 vs 20.0 F1 on video pointing and 56.2 vs 41.1 J&F on video tracking). Our model weights, new
datasets, and source code are available at https://allenai.org/blog/molmo2.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2025 - Molmo2 - Open Weights and Data for Vision-Language Models with Video Understanding and Grounding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Clark, Christopher, Zhang, Jieyu, Ma, Zixian, Park, Jae Sung, Tripathi, Rohun, Lee, Sangho, Salehi, Mohammadreza, Ren, Jason, Kim, Chris Dongjoo, Yang, Yinuo, Shao, Vincent, Yang, Yue, Huang, Weikai, Gao, Ziqi, Anderson, Taira, Zhang, Jianrui, Jain, Jitesh, Stoica, George, Farhadi, Ali, Krishna, Ranjay

