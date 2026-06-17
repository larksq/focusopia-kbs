---
doc_type: short
full_text: sources/1063 - Your Classifier Can Do More - Towards Balancing the Gaps in Classification, Robustness, and Generation.md
---

# 1063. Your Classifier Can Do More: Towards Balancing the Gaps in Classification, Robustness, and Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Your Classifier Can Do More: Towards Balancing the Gaps in Classification, Robustness, and Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Your_Classifier_Can_Do_More_Towards_Balancing_the_Gaps_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Your_Classifier_Can_Do_More_Towards_Balancing_the_Gaps_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Joint Energy-based Models (JEMs) are well known for their ability to unify classification and
generation within a single framework. Despite their promising generative and discriminative
performance, their robustness remains far inferior to adversarial training (AT), which, conversely,
achieves strong robustness but sacrifices clean accuracy and lacks generative ability. This inherent
trilemma--balancing classification accuracy, robustness, and generative capability--raises a
fundamental question: Can a single model achieve all three simultaneously? To answer this, we
conduct a systematic energy landscape analysis of clean, adversarial, and generated samples across
various JEM and AT variants. We observe that AT reduces the energy gap between clean and adversarial
samples, while JEMs narrow the gap between clean and synthetic ones. This observation suggests a key
insight: if the energy distributions of all three data types can be aligned, we might bridge their
performance disparities. Building on this idea, we propose Energy-based Joint Distribution
Adversarial Training (EB-JDAT), a unified generative-discriminative-robust framework that maximizes
the joint probability of clean and adversarial distribution. EB-JDAT introduces a novel min-max
energy optimization to explicitly aligning energies across clean, adversarial, and generated
samples. Extensive experiments on CIFAR-10, CIFAR-100, and ImageNet subsets demonstrate that EB-JDAT
achieves state-of-the-art robustness while maintaining near-original accuracy and competitive
generation quality of JEMs, effectively achieving a new trade-off frontier between accuracy,
robustness, and generation. The code is released at https://github.com/yujkc/EB-JDAT.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1063 - Your Classifier Can Do More - Towards Balancing the Gaps in Classification, Robustness, and Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Kaichao, Wang, He, Hao, Xiaoshuai, Yang, Xiulong, Liu, Ajian, Chu, Qi, Diao, Yunfeng, Hong, Richang

