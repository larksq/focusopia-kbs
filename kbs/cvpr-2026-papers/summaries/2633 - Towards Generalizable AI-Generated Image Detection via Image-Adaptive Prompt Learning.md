---
doc_type: short
full_text: sources/2633 - Towards Generalizable AI-Generated Image Detection via Image-Adaptive Prompt Learning.md
---

# 2633. Towards Generalizable AI-Generated Image Detection via Image-Adaptive Prompt Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Generalizable AI-Generated Image Detection via Image-Adaptive Prompt Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Towards_Generalizable_AI-Generated_Image_Detection_via_Image-Adaptive_Prompt_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Towards_Generalizable_AI-Generated_Image_Detection_via_Image-Adaptive_Prompt_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

In AI-generated image detection, current cutting-edge methods typically adapt pre-trained foundation
models through partial-parameter fine-tuning. However, these approaches often struggle to generalize
to forgeries from unseen generators, as the fine-tuned models capture only limited patterns from
training data and fail to reflect the evolving traits of new ones. To overcome this limitation, we
propose Image-Adaptive Prompt Learning (IAPL), a novel paradigm that dynamically adjusts the prompts
fed into the encoder according to each testing image, rather than fixing them after training. This
design significantly enhances robustness and adaptability to diverse forged images. The dynamic
prompts integrate conditional information with test-time adaptive tokens through a lightweight
learnable scaling factor. The conditional information is produced by a Conditional Information
Learner, which leverages CNN-based feature extractors to model both forgery-specific and general
conditions. The test-time adaptive tokens are optimized during inference on a single sample by
enforcing prediction consistency across multiple views, ensuring that the parameters align with the
current image. For the final decision, the optimal input with the highest prediction confidence is
selected. Extensive experiments show that IAPL achieves state-of-the-art performance, with mean
accuracies of 95.61% and 96.7% on the widely used UniversalFakeDetect and GenImage datasets,
respectively.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/deepfake-detection|Deepfake Detection]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/prompt-learning|Prompt Learning]]

## Source note

- [[sources/2633 - Towards Generalizable AI-Generated Image Detection via Image-Adaptive Prompt Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yiheng, Tan, Zichang, Xu, Guoqing, Lei, Zhen, Zhou, Xu, Yang, Yang

