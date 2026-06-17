---
doc_type: short
full_text: sources/1713 - Back to Source - Open-Set Continual Test-Time Adaptation via Domain Compensation.md
---

# 1713. Back to Source: Open-Set Continual Test-Time Adaptation via Domain Compensation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Back to Source: Open-Set Continual Test-Time Adaptation via Domain Compensation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Back_to_Source_Open-Set_Continual_Test-Time_Adaptation_via_Domain_Compensation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Back_to_Source_Open-Set_Continual_Test-Time_Adaptation_via_Domain_Compensation_CVPR_2026_paper.pdf

## Abstract-backed summary

Test-Time Adaptation (TTA) aims to mitigate distributional shifts between training and test domains
during inference time. However, existing TTA methods fall short in the realistic scenario where
models face both continually changing domains and the simultaneous emergence of unknown semantic
classes --- a challenging setting we term Open-set Continual Test-Time Adaptation (OCTTA). The
coupling of domain and semantic shifts often collapses the feature space, severely degrading both
classification and out-of-distribution detection. To tackle this, we propose DOmain COmpensation
(DOCO), a lightweight and effective framework that robustly performs domain adaptation and OOD
detection in a synergistic, closed loop. DOCO first performs dynamic, adaptation-conditioned sample
splitting to separate likely ID from OOD samples. Then, using only the ID samples, it learns a
domain compensation prompt by aligning feature statistics with the source domain, guided by a
structural preservation regularizer that prevents semantic distortion. This learned prompt is then
propagated to the OOD samples within the same batch, effectively isolating their semantic novelty
for more reliable detection. Extensive experiments on multiple challenging benchmarks demonstrate
that DOCO outperforms prior CTTA and OSTTA methods, establishing a new state-of-the-art for the
demanding OCTTA setting.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/1713 - Back to Source - Open-Set Continual Test-Time Adaptation via Domain Compensation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Yingkai, Chen, Chaoqi, Huang, Hui

