---
doc_type: short
full_text: sources/0023 - TALON - Test-time Adaptive Learning for On-the-Fly Category Discovery.md
---

# 0023. TALON: Test-time Adaptive Learning for On-the-Fly Category Discovery

**Source type:** CVPR 2026 accepted paper
**Paper title:** TALON: Test-time Adaptive Learning for On-the-Fly Category Discovery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_TALON_Test-time_Adaptive_Learning_for_On-the-Fly_Category_Discovery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_TALON_Test-time_Adaptive_Learning_for_On-the-Fly_Category_Discovery_CVPR_2026_paper.pdf

## Abstract-backed summary

On-the-fly category discovery (OCD) aims to recognize known categories while simultaneously
discovering novel ones from an unlabeled online stream, using a model trained only on labeled data.
Existing approaches freeze the feature extractor trained offline and employ a hash-based framework
that quantizes features into binary codes as class prototypes. However, discovering novel categories
with a fixed knowledge base is counterintuitive, as the learning potential of incoming data is
entirely neglected. In addition, feature quantization introduces information loss, diminishes
representational expressiveness, and amplifies intra-class variance. It often results in category
explosion, where a single class is fragmented into multiple pseudo-classes. To overcome these
limitations, we propose a test-time adaptation framework that enables learning through discovery. It
incorporates two complementary strategies: a semantic-aware prototype update and a stable test-time
encoder update. The former dynamically refines class prototypes to enhance classification, whereas
the latter integrates new information directly into the parameter space. Together, these components
allow the model to continuously expand its knowledge base with newly encountered samples.
Furthermore, we introduce a margin-aware logit calibration in the offline stage to enlarge
inter-class margins and improve intra-class compactness, thereby reserving embedding space for
future class discovery. Experiments on standard OCD benchmarks demonstrate that our method
substantially outperforms existing hash-based state-of-the-art approaches, yielding notable
improvements in novel-class accuracy and effectively mitigating category explosion. The code is
publicly available at https://github.com/ynanwu/TALON.

## Key concepts

- [[concepts/open-world-recognition|Open-World Recognition]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Source note

- [[sources/0023 - TALON - Test-time Adaptive Learning for On-the-Fly Category Discovery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Yanan, Yan, Yuhan, Chen, Tailai, Chi, Zhixiang, Wu, ZiZhang, Jin, Yi, Wang, Yang, Li, Zhenbo

