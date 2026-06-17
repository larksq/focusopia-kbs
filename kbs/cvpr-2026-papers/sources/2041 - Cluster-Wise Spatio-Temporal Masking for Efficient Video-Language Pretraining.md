---
doc_type: source
venue: CVPR 2026
paper_index: 2041
---

# 2041. Cluster-Wise Spatio-Temporal Masking for Efficient Video-Language Pretraining

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhuang_Cluster-Wise_Spatio-Temporal_Masking_for_Efficient_Video-Language_Pretraining_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhuang_Cluster-Wise_Spatio-Temporal_Masking_for_Efficient_Video-Language_Pretraining_CVPR_2026_paper.pdf
- Authors: Zhuang, Weijun, Huang, Yuqing, Meng, Weikang, Li, Xin, Liu, Ming, Hong, Xiaopeng, Wang, Yaowei, Zuo, Wangmeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2041 - Cluster-Wise Spatio-Temporal Masking for Efficient Video-Language Pretraining]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-language-understanding|Video-Language Understanding]]
- [[concepts/video-text-retrieval|Video-Text Retrieval]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

Large-scale video-language pretraining enables strong generalization across multimodal tasks but
often incurs prohibitive computational costs. Although recent advances in masked visual modeling
help mitigate this issue, they still suffer from two fundamental limitations: severe visual
information loss under high masking ratios and temporal information leakage caused by inter-frame
correlations. To address these challenges, we propose ClusterSTM, a Cluster-Wise Spatio-Temporal
Masking strategy for efficient video-language pretraining. ClusterSTM first performs intra-frame
clustering to partition visual tokens into multiple semantically independent clusters, then conducts
cluster-wise masking by retaining the token with the highest temporal density within each cluster.
Our masking strategy ensure that the retained tokens capture holistic video content while exhibit
strong temporal correlation. Additionally, we introduce a video-text relevance reconstruction
objective that aligns high-level multimodal semantics beyond conventional visual reconstruction.
Extensive experiments across multiple benchmarks demonstrate that ClusterSTM achieves superior
performance on video-text retrieval, video question answering, and video captioning tasks,
establishing a new state-of-the-art among efficient video-language models.

