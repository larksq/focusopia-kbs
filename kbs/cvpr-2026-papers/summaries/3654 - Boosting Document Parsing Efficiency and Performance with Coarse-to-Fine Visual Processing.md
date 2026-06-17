---
doc_type: short
full_text: sources/3654 - Boosting Document Parsing Efficiency and Performance with Coarse-to-Fine Visual Processing.md
---

# 3654. Boosting Document Parsing Efficiency and Performance with Coarse-to-Fine Visual Processing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Boosting Document Parsing Efficiency and Performance with Coarse-to-Fine Visual Processing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cui_Boosting_Document_Parsing_Efficiency_and_Performance_with_Coarse-to-Fine_Visual_Processing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cui_Boosting_Document_Parsing_Efficiency_and_Performance_with_Coarse-to-Fine_Visual_Processing_CVPR_2026_paper.pdf

## Abstract-backed summary

Document parsing is a fine-grained task where image resolution significantly impacts performance.
While advanced research leveraging vision-language models benefits from high-resolution input to
boost model performance, this often leads to a quadratic increase in the number of vision tokens and
significantly raises computational costs. We attribute this inefficiency to substantial visual
regions redundancy in document images, like background. To tackle this, we propose PaddleOCR-VL, a
novel coarse-to-fine architecture that focuses on semantically relevant regions while suppressing
redundant ones, thereby improving both efficiency and performance. Specifically, we introduce a
lightweight Valid Region Focus Module (VRFM) which leverages localization and contextual
relationship prediction capabilities to identify valid vision tokens. Subsequently, we design and
train a compact yet powerful 0.9B vision-language model (PaddleOCR-VL-0.9B) to perform detailed
recognition, guided by VRFM outputs to avoid direct processing of the entire large image. Extensive
experiments demonstrate that PaddleOCR-VL achieves state-of-the-art performance in both page-level
parsing and element-level recognition. It significantly outperforms existing solutions, exhibits
strong competitiveness against top-tier VLMs, and delivers fast inference while utilizing
substantially fewer vision tokens and parameters, highlighting the effectiveness of targeted
coarse-to-fine parsing for accurate and efficient document understanding. The source code and models
are publicly available at https://github.com/PaddlePaddle/PaddleOCR.

## Key concepts

- [[concepts/document-understanding|Document Understanding]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3654 - Boosting Document Parsing Efficiency and Performance with Coarse-to-Fine Visual Processing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cui, Cheng, Sun, Ting, Liang, Suyin, Gao, Tingquan, Zhang, Zelun, Liu, Jiaxuan, Wang, Xueqing, Zhou, Changda, Liu, Hongen, Lin, Manhui, Zhang, Yue, Zhang, Yubo, Zhang, Jing, Zhang, Jun, Wei, Xing, Liu, Yi, Yu, Dianhai, Ma, Yanjun

