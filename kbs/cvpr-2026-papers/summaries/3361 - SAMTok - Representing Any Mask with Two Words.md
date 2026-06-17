---
doc_type: short
full_text: sources/3361 - SAMTok - Representing Any Mask with Two Words.md
---

# 3361. SAMTok: Representing Any Mask with Two Words

**Source type:** CVPR 2026 accepted paper
**Paper title:** SAMTok: Representing Any Mask with Two Words
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_SAMTok_Representing_Any_Mask_with_Two_Words_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_SAMTok_Representing_Any_Mask_with_Two_Words_CVPR_2026_paper.pdf

## Abstract-backed summary

Pixel-wise capabilities are essential for building interactive intelligent systems. However,
pixel-wise multi-modal LLMs (MLLMs) remain difficult to scale due to complex region-level encoders,
specialized segmentation decoders, and incompatible training objectives. To address these
challenges, we present SAMTok, a discrete mask tokenizer that converts any region mask into two
special tokens and reconstructs the mask from these tokens with high fidelity. By treating masks as
a new language, SAMTok enables base MLLMs (such as the QwenVL series) to learn pixel-wise
capabilities through standard next-token prediction and simple reinforcement learning, without
architectural modifications and specialized loss design. SAMTok builds on SAM2 and is trained on
209M diverse masks using a mask encoder and residual vector quantizer to produce discrete, compact,
and information-rich tokens. With 5M SAMTok-formatted mask understanding and generation data
samples, QwenVL-SAMTok attains state-of-the-art or comparable results on region captioning, region
VQA, grounded conversation, referring segmentation, scene graph parsing, and multi-round interactive
segmentation. We further introduce a textual answer-matching reward that enables efficient
reinforcement learning for mask generation, delivering substantial improvements on GRES and GCG
benchmarks. Our results demonstrate a scalable and straightforward paradigm for equipping MLLMs with
strong pixel-wise capabilities.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/referring-segmentation|Referring Segmentation]]

## Source note

- [[sources/3361 - SAMTok - Representing Any Mask with Two Words]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Yikang, Zhang, Tao, Gong, Dengxian, Wu, Yuanzheng, Tian, Ye, Wang, Haochen, Yuan, Haobo, Wang, Jiacong, Qi, Lu, Fei, Hao, Ji, Shunping, Wang, Anran, Wang, Zhuochen, Wang, Yujing, Chen, Cheng, Li, Xiangtai

