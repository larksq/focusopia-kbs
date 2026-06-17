---
doc_type: short
full_text: sources/1901 - Measure The Feature Universe - Topology-based Pseudo Labeling and Gravity Consistency for Source-Free Domain Adaptation.md
---

# 1901. Measure The Feature Universe: Topology-based Pseudo Labeling and Gravity Consistency for Source-Free Domain Adaptation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Measure The Feature Universe: Topology-based Pseudo Labeling and Gravity Consistency for Source-Free Domain Adaptation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Measure_The_Feature_Universe_Topology-based_Pseudo_Labeling_and_Gravity_Consistency_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Measure_The_Feature_Universe_Topology-based_Pseudo_Labeling_and_Gravity_Consistency_CVPR_2026_paper.pdf

## Abstract-backed summary

Source-free domain adaptation (SFDA) adapts a pre-trained source model to an unlabeled target domain
using only the model itself, typically relying on pseudo labeling augmented with auxiliary knowledge
and consistency regularization (CR) mechanisms to alleviate noise in the generated pseudo labels.
However, existing approaches overlook the geometric structure of the target embedding manifold when
assigning pseudo labels, resulting in unreliable distance measurements and consequently severe
mislabeling. Moreover, existing CR is applied solely to output logits, making it insensitive to
feature-level reliability. To solve these issues, we propose a novel pseudo labeling scheme based on
Feature universe, which is an expanded embedding space that models class-wise target distributions
and Gravity consistency (GV) regularization, which modulates consistency strength according to
feature-level similarity. Our pseudo labeling strategy first models the embedding space with virtual
features to construct a feature universe. On this space, pseudo labels are generated through feature
traversal, which propagates labels only from statistically reliable regions. In addition, GV jointly
encourages logit- and feature-level consistency, aligning predictions for augmented images while
preserving the geometric structure of the embedding space. It further modulates the strength of CR
for each sample, preventing the confirmation of noisy pseudo labels through a gravity-based force
defined between two input embeddings. Experiments on Office-Home, DomainNet-126, and VisDA-C
demonstrate consistent improvements over prior SFDA methods, and incorporating GV into baselines
yields additional gains.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/1901 - Measure The Feature Universe - Topology-based Pseudo Labeling and Gravity Consistency for Source-Free Domain Adaptation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Jae Yun, Nam, Hyeok, Cho, Sung In

