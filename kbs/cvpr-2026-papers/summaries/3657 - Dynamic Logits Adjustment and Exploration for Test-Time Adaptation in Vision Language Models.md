---
doc_type: short
full_text: sources/3657 - Dynamic Logits Adjustment and Exploration for Test-Time Adaptation in Vision Language Models.md
---

# 3657. Dynamic Logits Adjustment and Exploration for Test-Time Adaptation in Vision Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dynamic Logits Adjustment and Exploration for Test-Time Adaptation in Vision Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Dynamic_Logits_Adjustment_and_Exploration_for_Test-Time_Adaptation_in_Vision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Dynamic_Logits_Adjustment_and_Exploration_for_Test-Time_Adaptation_in_Vision_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing Test-Time Adaptation (TTA) methods for Vision-Language Models (VLMs), focusing on designing
efficient adaptation parameters (eg. prompts or residual prototypes), predominantly rely on
high-confidence samples obtained via entropy-based filtering. However, this prevailing paradigm
implicitly inherits the VLM's class-wise prediction biases and leads to insufficient coverage of the
test distribution, rendering the adaptation process biased and insufficiently exploratory.To
overcome these limitations, we propose Dynamic Logits Adjustment and Exploration (DLAE), a novel
framework that integrates Dynamic Logit Adjustment (DLA) with a Consistency-Guided Exploratory Cache
(CGEC). DLA dynamically recalibrates model logits based on test prediction statistics, thereby
mitigating class-wise prediction inconsistencies. Different from traditional cache mechanisms, our
CGEC actively identifies additional samples near decision boundaries whose predicted labels are
sensitive to the logit adjustment, thereby exploring beyond only high-confidence samples. By
enforcing semantic and temporal consistency, the cache preserves the reliability of selected samples
while enabling cautious yet effective exploration of low-confidence regions, ultimately yielding
stable and reliable adaptation.Extensive experiments across multiple vision-language benchmarks
demonstrate that our approach consistently surpasses state-of-the-art TTA methods, showing superior
stability, adaptability, and generalization.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3657 - Dynamic Logits Adjustment and Exploration for Test-Time Adaptation in Vision Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Haoyan, Liu, Yahao, Lei, Yinjie, Duan, Lixin, Li, Wen

