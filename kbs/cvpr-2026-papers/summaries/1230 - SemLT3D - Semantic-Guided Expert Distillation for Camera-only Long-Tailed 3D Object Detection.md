---
doc_type: short
full_text: sources/1230 - SemLT3D - Semantic-Guided Expert Distillation for Camera-only Long-Tailed 3D Object Detection.md
---

# 1230. SemLT3D: Semantic-Guided Expert Distillation for Camera-only Long-Tailed 3D Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** SemLT3D: Semantic-Guided Expert Distillation for Camera-only Long-Tailed 3D Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Vo_SemLT3D_Semantic-Guided_Expert_Distillation_for_Camera-only_Long-Tailed_3D_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Vo_SemLT3D_Semantic-Guided_Expert_Distillation_for_Camera-only_Long-Tailed_3D_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Camera-only 3D object detection has emerged as a cost-effective and scalable alternative to LiDAR
for autonomous driving, yet existing methods primarily prioritize overall performance while
overlooking the severe long-tail imbalance inherent in real-world datasets. In practice, many rare
but safety-critical categories such as children, strollers, or emergency vehicles are heavily
underrepresented, leading to biased learning and degraded performance. This challenge is further
exacerbated by pronounced inter-class ambiguity (e.g., visually similar subclasses) and substantial
intra-class diversity (e.g., objects varying widely in appearance, scale, pose, or context), which
together hinder reliable long-tail recognition. In this work, we introduce SemLT3D, a
Semantic-Guided Expert Distillation framework designed to enrich the representation space for
underrepresented classes through semantic priors. SemLT3D consists of: (1) a language-guided
mixture-of-experts module that routes 3D queries to specialized experts according to their semantic
affinity, enabling the model to better disentangle confusing classes and specialize on tail
distributions; and (2) a semantic projection distillation pipeline that aligns 3D queries with
CLIP-informed 2D semantics, producing more coherent and discriminative features across diverse
visual manifestations. Although motivated by long-tail imbalance, the semantically structured
learning in SemLT3D also improves robustness under broader appearance variations and challenging
corner cases, offering a principled step toward more reliable camera-only 3D perception.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/1230 - SemLT3D - Semantic-Guided Expert Distillation for Camera-only Long-Tailed 3D Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Vo, Hao, Vo, Khoa, Phan, Thinh, Cuong, Ngo Xuan, Doretto, Gianfranco, Nguyen, Hien, Nguyen, Anh, Le, Ngan

