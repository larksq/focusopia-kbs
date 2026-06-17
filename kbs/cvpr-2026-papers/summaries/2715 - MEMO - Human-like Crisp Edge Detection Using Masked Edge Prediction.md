---
doc_type: short
full_text: sources/2715 - MEMO - Human-like Crisp Edge Detection Using Masked Edge Prediction.md
---

# 2715. MEMO: Human-like Crisp Edge Detection Using Masked Edge Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** MEMO: Human-like Crisp Edge Detection Using Masked Edge Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cheng_MEMO_Human-like_Crisp_Edge_Detection_Using_Masked_Edge_Prediction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cheng_MEMO_Human-like_Crisp_Edge_Detection_Using_Masked_Edge_Prediction_CVPR_2026_paper.pdf

## Abstract-backed summary

Learning-based edge detection models trained with cross-entropy loss often suffer from thick edge
predictions, which deviate from the crisp, single-pixel annotations typically provided by humans.
While previous approaches to achieving crisp edges have focused on designing specialized loss
functions or modifying network architectures, we show that a carefully designed training and
inference strategy alone is sufficient to achieve human-like edge quality. In this work, we
introduce the Masked Edge Prediction MOdel (MEMO), which produces both accurate and crisp edges
using only cross-entropy loss. We first construct a large-scale synthetic edge dataset to pre-train
MEMO, enhancing its generalization ability. Subsequent fine-tuning on downstream datasets requires
only a lightweight module comprising 1.2% additional parameters. During training, MEMO learns to
predict edges under varying ratios of input masking. A key insight guiding our inference is that
thick edge predictions typically exhibit a confidence gradient: high in the center and lower toward
the boundaries. Leveraging this, we propose a novel progressive prediction strategy that
sequentially finalizes edge predictions in order of prediction confidence, resulting in thinner and
more precise contours. Our method achieves visually appealing, post-processing-free, human-like edge
maps and outperforms prior methods on crispness-aware evaluations. \href
https://github.com/cplusx/MEMO_Edge_Detection https://github.com/cplusx/MEMO_Edge_Detection

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/2715 - MEMO - Human-like Crisp Edge Detection Using Masked Edge Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cheng, Jiaxin, Wu, Yue, Zhou, Yicong

