---
doc_type: short
full_text: sources/0769 - FedCART - Tackling Long-Tailed Distributions in Federated Adversarial Training via Classifier Refinement.md
---

# 0769. FedCART: Tackling Long-Tailed Distributions in Federated Adversarial Training via Classifier Refinement

**Source type:** CVPR 2026 accepted paper
**Paper title:** FedCART: Tackling Long-Tailed Distributions in Federated Adversarial Training via Classifier Refinement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qin_FedCART_Tackling_Long-Tailed_Distributions_in_Federated_Adversarial_Training_via_Classifier_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qin_FedCART_Tackling_Long-Tailed_Distributions_in_Federated_Adversarial_Training_via_Classifier_CVPR_2026_paper.pdf

## Abstract-backed summary

Growing privacy and security demands in the real world have spurred interest in adversarially robust
Federated Learning (FL). While Adversarial Training (AT) is a well-established defense in
centralized learning, its extension to the federated setting, known as Federated Adversarial
Training (FAT), faces significant challenges due to data heterogeneity across clients. Existing FAT
methods have made significant contributions, but they typically assume a balanced global data
distribution, an assumption that rarely holds true in practice due to the prevalence of long-tailed
distributions. This work first identifies and diagnoses the severe performance degradation of FAT
under long-tailed data, attributing it to skewed feature representations and impaired classifier
discriminability. To address this, we propose FedCART, a novel FAT framework that decouples the
model into a shared feature extractor and a dual-classifier structure. On the client side, a
representation-alignment loss enhances adversarial robustness, while gradient-based class prototypes
are extracted for classifier calibration. On the server side, models and prototype sets are
aggregated to synthesize balanced virtual features, enabling the re-training of an auxiliary
classifier to mitigate long-tailed bias. Extensive experiments demonstrate that FedCART
significantly improves both accuracy and robustness, outperforming state-of-the-art FAT methods. To
the best of our knowledge, this is the first work to systematically investigate and address FAT
under long-tailed distributions, representing a significant step toward practical adversarial
robustness in FL.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/federated-learning|Federated Learning]]

## Source note

- [[sources/0769 - FedCART - Tackling Long-Tailed Distributions in Federated Adversarial Training via Classifier Refinement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qin, Yuchen, Zhou, Yizhi, Wang, Junxiao, Xie, Xin, Qi, Heng

