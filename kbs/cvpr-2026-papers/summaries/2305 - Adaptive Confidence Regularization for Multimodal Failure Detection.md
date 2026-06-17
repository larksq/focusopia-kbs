---
doc_type: short
full_text: sources/2305 - Adaptive Confidence Regularization for Multimodal Failure Detection.md
---

# 2305. Adaptive Confidence Regularization for Multimodal Failure Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Adaptive Confidence Regularization for Multimodal Failure Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Adaptive_Confidence_Regularization_for_Multimodal_Failure_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Adaptive_Confidence_Regularization_for_Multimodal_Failure_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

The deployment of multimodal models in high-stakes domains, such as self-driving vehicles and
medical diagnostics, demands not only strong predictive performance but also reliable mechanisms for
detecting failures. In this work, we address the largely unexplored problem of failure detection in
multimodal contexts. We propose Adaptive Confidence Regularization (ACR), a novel framework
specifically designed to detect multimodal failures. Our approach is driven by a key observation: in
most failure cases, the confidence of the multimodal prediction is significantly lower than that of
at least one unimodal branch, a phenomenon we term confidence degradation. To mitigate this, we
introduce an Adaptive Confidence Loss that penalizes such degradations during training. In addition,
we propose Multimodal Feature Swapping, a novel outlier synthesis technique that generates
challenging, failure-aware training examples. By training with these synthetic failures, ACR learns
to more effectively recognize and reject uncertain predictions, thereby improving overall
reliability. Extensive experiments across four datasets, three modalities, and multiple evaluation
settings demonstrate that ACR achieves consistent and robust gains. The source code will be
available at https://github.com/mona4399/ACR.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2305 - Adaptive Confidence Regularization for Multimodal Failure Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Moru, Dong, Hao, Fink, Olga, Trapp, Mario

