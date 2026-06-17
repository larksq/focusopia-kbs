---
doc_type: short
full_text: sources/0150 - Inside-Out - Measuring Generalization in Vision Transformers Through Inner Workings.md
---

# 0150. Inside-Out: Measuring Generalization in Vision Transformers Through Inner Workings

**Source type:** CVPR 2026 accepted paper
**Paper title:** Inside-Out: Measuring Generalization in Vision Transformers Through Inner Workings
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_Inside-Out_Measuring_Generalization_in_Vision_Transformers_Through_Inner_Workings_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_Inside-Out_Measuring_Generalization_in_Vision_Transformers_Through_Inner_Workings_CVPR_2026_paper.pdf

## Abstract-backed summary

Reliable generalization metrics are fundamental to the evaluation of machine learning models.
Especially in high-stakes applications where labeled target data are scarce, evaluation of models'
generalization performance under distribution shift is a pressing need. We focus on two practical
scenarios: (1) Before deployment, how to select the best model for unlabeled target data? (2) After
deployment, how to monitor model performance under distribution shift? The central need in both
cases is a reliable and label-free proxy metric. Yet existing proxy metrics, such as model
confidence or accuracy-on-the-line, are often unreliable as they only assess model output while
ignoring the internal mechanisms that produce them. We address this limitation by introducing a new
perspective: using the inner workings of a model, i.e., circuits, as a predictive metric of
generalization performance. Leveraging circuit discovery, we extract the causal interactions between
internal representations as a circuit, from which we derive two metrics tailored to the two
practical scenarios. (1) Before deployment, we introduce Dependency Depth Bias, which measures
different models' generalization capability on target data. (2) After deployment, we propose Circuit
Shift Score, which predicts a model's generalization under different distribution shifts. Across
various tasks, both metrics demonstrate significantly improved correlation with generalization
performance, outperforming existing proxies by an average of 13.4% and 34.1%, respectively. Our code
is available at https://github.com/deep-real/GenCircuit.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]

## Source note

- [[sources/0150 - Inside-Out - Measuring Generalization in Vision Transformers Through Inner Workings]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Peng, Yunxiang, Ma, Mengmeng, Yao, Ziyu, Peng, Xi

