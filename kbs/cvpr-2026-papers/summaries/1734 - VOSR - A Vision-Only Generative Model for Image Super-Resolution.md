---
doc_type: short
full_text: sources/1734 - VOSR - A Vision-Only Generative Model for Image Super-Resolution.md
---

# 1734. VOSR: A Vision-Only Generative Model for Image Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** VOSR: A Vision-Only Generative Model for Image Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_VOSR_A_Vision-Only_Generative_Model_for_Image_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_VOSR_A_Vision-Only_Generative_Model_for_Image_Super-Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

Large-scale pre-trained text-to-image (T2I) diffusion models, such as Stable Diffusion, can be
finetuned for image super-resolution (SR) with highly realistic details. While impressive,
pre-training such multi-modal models demands billions of high-quality text-image pairs and
substantial computational resources, despite that SR is fundamentally an image-to-image (I2I) task.
This raises a critical question: do we truly need multi-modal priors and billion-scale text-image
data to solve a purely vision task? In this paper, we propose **VOSR**, a **V**ision-**O**nly
**S**uper-**R**esolution framework that eliminates the need for textual priors and multi-modal
pretraining. We identify two key limitations in previous image-based, uni-modal diffusion models:
limited visual semantic guidance and unstable unconditional training. To this end, we leverage a
pretrained vision encoder to inject semantic cues, and introduce a relaxed unconditional objective
that partially uses the low-quality condition to stabilize training. To accelerate inference, we
adopt a modified shortcut model for one-step SR with minimal quality degradation. VOSR is trained
from scratch with significantly less data and a lower computational cost compared to T2I-based
diffusion models. However, VOSR achieves comparable or even better performance than state-of-the-art
T2I-tuned SR methods on both synthetic and real-world benchmarks, demonstrating its potential as a
scalable and competitive alternative for generative SR. Codes and models will be made publicly
available.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1734 - VOSR - A Vision-Only Generative Model for Image Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Rongyuan, Sun, Lingchen, Zhang, Zhengqiang, Kong, Xiangtao, Zhao, Jixin, Wang, Shihao, Zhang, Lei

