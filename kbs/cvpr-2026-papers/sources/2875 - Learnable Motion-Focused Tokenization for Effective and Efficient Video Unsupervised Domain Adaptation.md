---
doc_type: source
venue: CVPR 2026
paper_index: 2875
---

# 2875. Learnable Motion-Focused Tokenization for Effective and Efficient Video Unsupervised Domain Adaptation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Learnable_Motion-Focused_Tokenization_for_Effective_and_Efficient_Video_Unsupervised_Domain_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Learnable_Motion-Focused_Tokenization_for_Effective_and_Efficient_Video_Unsupervised_Domain_CVPR_2026_paper.pdf
- Authors: Liu, Tzu Ling, Stavness, Ian, Rochan, Mrigank
- Local PDF: not downloaded

## Linked summary

- [[summaries/2875 - Learnable Motion-Focused Tokenization for Effective and Efficient Video Unsupervised Domain Adaptation]]

## Concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

Video Unsupervised Domain Adaptation (VUDA) poses a significant challenge in action recognition,
requiring the adaptation of a model from a labeled source domain to an unlabeled target domain.
Despite recent advances, existing VUDA methods often fall short of fully supervised performance, a
key reason being the prevalence of static and uninformative backgrounds that exacerbate domain
shifts. Additionally, prior approaches largely overlook computational efficiency, limiting
real-world adoption. To address these issues, we propose Learnable Motion-Focused Tokenization
(LMFT) for VUDA. LMFT tokenizes video frames into patch tokens and learns to discard low-motion,
redundant tokens, primarily corresponding to background regions, while retaining motion-rich,
action-relevant tokens for adaptation. Extensive experiments on three standard VUDA benchmarks
across 21 domain adaptation settings show that our VUDA framework with LMFT achieves
state-of-the-art performance while significantly reducing computational overhead. LMFT thus enables
VUDA that is both effective and computationally efficient.

