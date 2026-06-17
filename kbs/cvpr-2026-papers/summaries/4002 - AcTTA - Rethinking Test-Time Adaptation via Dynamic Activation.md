---
doc_type: short
full_text: sources/4002 - AcTTA - Rethinking Test-Time Adaptation via Dynamic Activation.md
---

# 4002. AcTTA: Rethinking Test-Time Adaptation via Dynamic Activation

**Source type:** CVPR 2026 accepted paper
**Paper title:** AcTTA: Rethinking Test-Time Adaptation via Dynamic Activation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_AcTTA_Rethinking_Test-Time_Adaptation_via_Dynamic_Activation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_AcTTA_Rethinking_Test-Time_Adaptation_via_Dynamic_Activation_CVPR_2026_paper.pdf

## Abstract-backed summary

Test-time adaptation (TTA) aims to mitigate performance degradation under distribution shifts by
updating model parameters during inference. Existing approaches have primarily framed adaptation
around affine modulation, focusing on recalibrating normalization layers. This perspective, while
effective, overlooks another influential component in representation dynamics: the activation
function. We revisit this overlooked space and propose AcTTA, an activation-aware framework that
reinterprets conventional activation functions from a learnable perspective and updates them
adaptively at test time. AcTTA reformulates conventional activation functions (e.g., ReLU, GELU)
into parameterized forms that shift their response threshold and modulate gradient sensitivity,
enabling the network to adjust activation behavior under domain shifts. This functional
reparameterization enables continuous adjustment of activation behavior without modifying network
weights or requiring source data. Despite its simplicity, AcTTA achieves robust and stable
adaptation across diverse corruptions. Across CIFAR10-C, CIFAR100-C, and ImageNet-C, AcTTA
consistently surpasses normalization-based TTA methods. Our findings highlight activation adaptation
as a compact and effective route toward domain-shift-robust test-time learning, broadening the
prevailing affine-centric view of adaptation.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/4002 - AcTTA - Rethinking Test-Time Adaptation via Dynamic Activation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Hyeongyu, Han, Geonhui, Hwang, Dosik

