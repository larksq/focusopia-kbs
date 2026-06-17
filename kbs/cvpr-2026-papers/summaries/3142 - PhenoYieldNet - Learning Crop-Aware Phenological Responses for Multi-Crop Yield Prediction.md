---
doc_type: short
full_text: sources/3142 - PhenoYieldNet - Learning Crop-Aware Phenological Responses for Multi-Crop Yield Prediction.md
---

# 3142. PhenoYieldNet: Learning Crop-Aware Phenological Responses for Multi-Crop Yield Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** PhenoYieldNet: Learning Crop-Aware Phenological Responses for Multi-Crop Yield Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_PhenoYieldNet_Learning_Crop-Aware_Phenological_Responses_for_Multi-Crop_Yield_Prediction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_PhenoYieldNet_Learning_Crop-Aware_Phenological_Responses_for_Multi-Crop_Yield_Prediction_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate crop yield prediction is crucial for sustainable agriculture and global food security.
While existing methods are predominantly developed for single-crop prediction, they often struggle
to generalize across diverse crop types, without addressing the unique crop phenological responses
that are dynamically modulated by complex weather patterns. In this paper, we propose PhenoYieldNet,
a multi-crop yield prediction framework that learns crop-specific phenology by explicitly modeling
their responses with temporal drivers. Specifically, we develop a crop-aware temporal decoder
consisting of a Crop Phenology Bank (CPB) and a Crop Phenology Attention (CPA) module. The CPB
integrates a set of learnable embeddings, which leverage a query to guide the CPA module to learn
the most relevant phenology patterns for the specific crop. And the CPA module explicitly captures
multi-scale trend and variation components to construct temporal contexts, enabling the model to
dynamically adjust the attention across different phenological stages. To learn robust and
generalizable features for multi-crop prediction, the encoder is initialized with a pre-trained
foundation model, and further adapted via a self-supervised Temporal Contrastive Adaptation strategy
to align with agricultural temporal dynamics. Extensive experiments conducted on multi-crop datasets
indicate that our proposed method significantly outperforms state-of-the-art methods, exhibiting
strong generalization capabilities across different regions and crops.

## Key concepts

- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/3142 - PhenoYieldNet - Learning Crop-Aware Phenological Responses for Multi-Crop Yield Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Yu, Zhu, Xiaogang, Zeng, Shan, Xiang, Wei, Bishop, Thomas Francis, Wang, Zhiyong, Hu, Kun

