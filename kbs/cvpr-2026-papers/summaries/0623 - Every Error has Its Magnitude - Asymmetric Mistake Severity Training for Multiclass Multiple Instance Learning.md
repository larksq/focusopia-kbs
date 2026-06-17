---
doc_type: short
full_text: sources/0623 - Every Error has Its Magnitude - Asymmetric Mistake Severity Training for Multiclass Multiple Instance Learning.md
---

# 0623. Every Error has Its Magnitude: Asymmetric Mistake Severity Training for Multiclass Multiple Instance Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Every Error has Its Magnitude: Asymmetric Mistake Severity Training for Multiclass Multiple Instance Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hong_Every_Error_has_Its_Magnitude_Asymmetric_Mistake_Severity_Training_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hong_Every_Error_has_Its_Magnitude_Asymmetric_Mistake_Severity_Training_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Multiple Instance Learning (MIL) has emerged as a promising paradigm for Whole Slide Image (WSI)
diagnosis, offering effective learning with limited annotations. However, existing MIL frameworks
overlook diagnostic priorities and fail to differentiate the severity of misclassifications in
multiclass, leaving clinically critical errors unaddressed. We propose a mistake-severity-aware
training strategy that organizes diagnostic classes into a hierarchical structure, with each level
optimized using a severity-weighted cross-entropy loss that penalizes high-severity
misclassifications more strongly. Additionally, hierarchical consistency is enforced through
probabilistic alignment, a semantic feature remix applied to the instance bag to robustly train
class priority and accommodate clinical cases involving multiple symptoms. An asymmetric Mikel's
Wheel-based metric is also introduced to quantify the severity of errors specific to medical fields.
Experiments on challenging public and real-world in-house datasets demonstrate that our approach
significantly mitigates critical errors in MIL diagnosis compared to existing methods. We present
additional experimental results on natural domain data to demonstrate the generalizability of our
proposed method beyond medical contexts.

## Key concepts

- [[concepts/histopathology-image-analysis|Histopathology Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/preference-learning|Preference Learning]]

## Source note

- [[sources/0623 - Every Error has Its Magnitude - Asymmetric Mistake Severity Training for Multiclass Multiple Instance Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hong, Sungrae, Jeong, Jiwon, Shin, Jisu, Han, Donghee, Lee, Sol, Kim, Kyungeun, Yi, Mun Yong

