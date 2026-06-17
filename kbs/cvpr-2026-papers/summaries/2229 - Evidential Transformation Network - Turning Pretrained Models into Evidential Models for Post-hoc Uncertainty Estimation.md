---
doc_type: short
full_text: sources/2229 - Evidential Transformation Network - Turning Pretrained Models into Evidential Models for Post-hoc Uncertainty Estimation.md
---

# 2229. Evidential Transformation Network: Turning Pretrained Models into Evidential Models for Post-hoc Uncertainty Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Evidential Transformation Network: Turning Pretrained Models into Evidential Models for Post-hoc Uncertainty Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chun_Evidential_Transformation_Network_Turning_Pretrained_Models_into_Evidential_Models_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chun_Evidential_Transformation_Network_Turning_Pretrained_Models_into_Evidential_Models_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Pretrained models have become standard in both vision and language, yet they typically do not
provide reliable measures of confidence. Existing uncertainty estimation methods--such as deep
ensembles and MC dropout--are often too computationally expensive to deploy in practice. Evidential
Deep Learning (EDL) offers a more efficient alternative, but it requires models to be trained to
output evidential quantities from the start, which is rarely true for pretrained networks. To enable
EDL-style uncertainty estimation in pretrained models, we propose the Evidential Transformation
Network (ETN), a lightweight post-hoc module that converts a pretrained predictor into an evidential
model. ETN operates in logit space: it learns a sample-dependent affine transformation of the logits
and interprets the transformed outputs as parameters of a Dirichlet distribution for uncertainty
estimation. We evaluate ETN on image classification and large language model question-answering
benchmarks, under both in-distribution and out-of-distribution settings. ETN consistently improves
uncertainty estimation over post-hoc baselines, while preserving accuracy and adding only minimal
computational overhead.

## Key concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/2229 - Evidential Transformation Network - Turning Pretrained Models into Evidential Models for Post-hoc Uncertainty Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chun, Yongchan, Park, Chanhee, Yoon, Jeongho, Seo, Jaehyung, Lim, Heuiseok

