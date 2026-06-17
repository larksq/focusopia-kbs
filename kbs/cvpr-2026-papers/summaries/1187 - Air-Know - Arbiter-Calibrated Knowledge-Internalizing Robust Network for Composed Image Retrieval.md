---
doc_type: short
full_text: sources/1187 - Air-Know - Arbiter-Calibrated Knowledge-Internalizing Robust Network for Composed Image Retrieval.md
---

# 1187. Air-Know: Arbiter-Calibrated Knowledge-Internalizing Robust Network for Composed Image Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** Air-Know: Arbiter-Calibrated Knowledge-Internalizing Robust Network for Composed Image Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fu_Air-Know_Arbiter-Calibrated_Knowledge-Internalizing_Robust_Network_for_Composed_Image_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fu_Air-Know_Arbiter-Calibrated_Knowledge-Internalizing_Robust_Network_for_Composed_Image_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

Composed Image Retrieval (CIR) has attracted significant attention due to its flexible multimodal
query method, yet its development is severely constrained by the Noisy Triplet Correspondence (NTC)
problem. Most existing robust learning methods rely on the "small loss hypothesis", but the unique
semantic ambiguity in NTC, such as "partial matching", invalidates this assumption, leading to
unreliable noise identification. This entraps the model in a self dependent vicious cycle where the
learner is intertwined with the arbiter, ultimately causing catastrophic "representation pollution".
To address this critical challenge, we propose a novel "Expert-Proxy-Diversion" decoupling paradigm,
named Air-Know (ArbIteR calibrated Knowledge iNternalizing rObust netWork). Air-Know incorporates
three core modules: (1) The External Prior Arbitration (EPA) module, which utilizes Multimodal Large
Language Models (MLLMs) as an offline expert to construct a high precision anchor dataset; (2)
Expert Knowledge Internalization (EKI) module, which efficiently guides a lightweight proxy
"arbiter" to internalize the expert's discriminative logic; (3) Dual Stream Reconciliation (DSR)
module, which leverages the EKI's matching confidence to divert the training data, achieving a clean
alignment stream and a representation feedback reconciliation stream. Extensive experiments on
multiple CIR benchmark datasets demonstrate that Air-Know significantly outperforms existing SOTA
methods under the NTC setting, while also showing strong competitiveness in traditional CIR.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/1187 - Air-Know - Arbiter-Calibrated Knowledge-Internalizing Robust Network for Composed Image Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fu, Zhiheng, Hu, Yupeng, Yang, Qianyun, Zhang, Shiqi, Chen, Zhiwei, Li, Zixu

