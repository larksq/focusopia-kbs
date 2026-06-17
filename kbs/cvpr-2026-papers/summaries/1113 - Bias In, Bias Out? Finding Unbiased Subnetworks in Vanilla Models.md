---
doc_type: short
full_text: sources/1113 - Bias In, Bias Out? Finding Unbiased Subnetworks in Vanilla Models.md
---

# 1113. Bias In, Bias Out? Finding Unbiased Subnetworks in Vanilla Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bias In, Bias Out? Finding Unbiased Subnetworks in Vanilla Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/De_Moura_Matos_Bias_In_Bias_Out_Finding_Unbiased_Subnetworks_in_Vanilla_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/De_Moura_Matos_Bias_In_Bias_Out_Finding_Unbiased_Subnetworks_in_Vanilla_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

The issue of algorithmic biases in deep learning has led to the development of various debiasing
techniques, many of which perform complex training procedures or dataset manipulation. However, an
intriguing question arises: is it possible to extract fair and bias-agnostic subnetworks from
standard vanilla-trained models without relying on additional data, such as unbiased training set?
In this work, we introduce Bias-Invariant Subnetwork Extraction (BISE), a learning strategy that
identifies and isolates "bias-free" subnetworks that already exist within conventionally trained
models, without retraining or finetuning the original parameters. Our approach demonstrates that
such subnetworks can be extracted via pruning and can operate without modification, effectively
relying less on biased features and maintaining robust performance. Our findings contribute towards
efficient bias mitigation through structural adaptation of pre-trained neural networks via parameter
removal, as opposed to costly strategies that are either data-centric or involve (re)training all
model parameters. Extensive experiments on common benchmarks show the advantages of our approach in
terms of the performance and computational efficiency of the resulting debiased model.

## Key concepts

- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/1113 - Bias In, Bias Out? Finding Unbiased Subnetworks in Vanilla Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: De Moura Matos, Ivan Luiz, Saoud, Abdel Djalil Sad, Iakovleva, Ekaterina, Pastore, Vito Paolo, Tartaglione, Enzo

