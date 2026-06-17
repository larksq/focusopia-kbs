---
doc_type: source
venue: CVPR 2026
paper_index: 2317
---

# 2317. Beyond [CLS] Token: Query-Driven Token-Level Forgery Purification for Generalizable Deepfake Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Beyond_CLS_Token_Query-Driven_Token-Level_Forgery_Purification_for_Generalizable_Deepfake_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Beyond_CLS_Token_Query-Driven_Token-Level_Forgery_Purification_for_Generalizable_Deepfake_CVPR_2026_paper.pdf
- Authors: Wang, Changshuo, Wang, Jiangming, Zhang, Ke-Yue, Yao, Taiping, Ding, Shouhong, Wang, Shunli, Yi, Ran, Ma, Lizhuang
- Local PDF: not downloaded

## Linked summary

- [[summaries/2317 - Beyond [CLS] Token - Query-Driven Token-Level Forgery Purification for Generalizable Deepfake Detection]]

## Concepts

- [[concepts/deepfake-detection|Deepfake Detection]]
- [[concepts/media-forensics|Media Forensics]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

We investigate state-of-the-art deepfake detectors that leverage ViT-based vision foundation models
and discover that the [CLS] token suffers from the Pre-trained Information Bias (PIB), i.e., it
tends to mainly focus on global semantics due to the knowledge dominated by pre-trained model
parameters, while struggling to emphasize subtle local forgery cues. To overcome this limitation,
one potential way is incorporating the token-level features to reform a detection-specific token. To
this end, we propose Query-Driven Token-Level Forgery Purification (QTFP) framework to better
capture local forgery traces without losing useful pre-trained prior. Specifically, we introduce
randomly initialized, learnable query tokens independent of the backbone and prior knowledge, which
effectively aggregate multi-patch evidence into a global token for detection. To make query tokens
focus on meaningful regions, we propose a theoretical fake-likelihood contrastive learning loss,
which employs a weighting strategy to highlight significant fake regions while diminishing real-like
patch impact. Using SNR theory, we verify that the designed weight is both reliable and informative.
To further maintain useful authentic information, a real-attention alignment constraint is applied
to query tokens. These designs go beyond relying solely on the [CLS] token by jointly reorganizing
real and fake information across all tokens, which successfully enhance detector robustness.
Extensive experiments on diverse datasets demonstrate the effectiveness of our method.

