---
doc_type: short
full_text: sources/1902 - Boosting Vision-Language Models Towards Cross-Domain Incremental Object Detection.md
---

# 1902. Boosting Vision-Language Models Towards Cross-Domain Incremental Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Boosting Vision-Language Models Towards Cross-Domain Incremental Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Boosting_Vision-Language_Models_Towards_Cross-Domain_Incremental_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Boosting_Vision-Language_Models_Towards_Cross-Domain_Incremental_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Incremental Object Detection (IOD) aims to equip detectors with the ability to handle dynamic
environments and emerging object categories, and the rise of vision-language models has
substantially advanced this goal. However, existing studies often oversimplify real-world scenarios
by assuming the incremental tasks come from a single general domain. To better investigate
vision-language models under IOD, it is necessary to explore more generalized scenarios that
encompass both novel categories and domains. To this end, we propose Cross-Domain Incremental Object
Detection (CDIOD), a new benchmark that assesses the ability to continuously adapt to diverse object
detection tasks across domains. CDIOD reveals that existing methods struggle to balance between
adaptivity and stability under substantial domain shifts. To tackle this challenge, we propose
Dynamic Group Subspace (DGS), a novel framework that dynamically groups tasks by distribution to
promote knowledge sharing and prevent task collisions; progressively consolidates adapters to build
shared subspaces and control parameter growth; and implements a dynamic training pipeline to
maintain a proper stability-adaptivity balance. DGS enables vision-language models to effectively
handle task streams of various distribution shifts. Extensive experiments across three benchmarks
demonstrate that DGS achieves SOTA performance, highlighting its robustness in diverse incremental
learning scenarios. Code is available at https://github.com/Never-wx/dgs.

## Key concepts

- [[concepts/incremental-object-detection|Incremental Object Detection]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1902 - Boosting Vision-Language Models Towards Cross-Domain Incremental Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xu, Lin, Zihan, Zhang, Yixin, Wang, Zilei

