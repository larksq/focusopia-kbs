---
doc_type: short
full_text: sources/3259 - Generalized and Personalized Federated Learning with Black-Box Foundation Models via Orthogonal Transformations.md
---

# 3259. Generalized and Personalized Federated Learning with Black-Box Foundation Models via Orthogonal Transformations

**Source type:** CVPR 2026 accepted paper
**Paper title:** Generalized and Personalized Federated Learning with Black-Box Foundation Models via Orthogonal Transformations
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kong_Generalized_and_Personalized_Federated_Learning_with_Black-Box_Foundation_Models_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kong_Generalized_and_Personalized_Federated_Learning_with_Black-Box_Foundation_Models_via_CVPR_2026_paper.pdf

## Abstract-backed summary

Federated Learning (FL) facilitates decentralized model training while preserving data privacy.
However, achieving both robust generalization and effective personalization simultaneously in
heterogeneous (non-IID) environments remains a formidable challenge. Furthermore, the widespread
adoption of proprietary Foundation Models (FMs) introduces a critical requirement for dual privacy:
(a) protecting sensitive client data and (b) securing the server's valuable intellectual property.
This mandates strictly black-box access to the FM. To address these multifaceted challenges, we
introduce FedOT, a novel FL framework optimized for black-box FMs. FedOT employs a shared global
task-dependent classifier while facilitating local adaptation through client-specific orthogonal
transformations applied externally to the FM embeddings. This architecture inherently guarantees
that the FM's internal parameters remain inaccessible and unmodified. By enforcing orthogonality,
FedOT effectively mitigates gradient conflicts across diverse clients, which is theoretically
bounded, preserves the semantic integrity of the FM representations, and achieves robust performance
under significant data heterogeneity. The synergy of global and local parameters optimally balances
generalization and personalization, markedly outperforming baseline FL methods across diverse
benchmarks. Extensive empirical analysis, including rigorous multi-seed validation and scalability
assessments, substantiates the robustness, efficiency, and superior performance of FedOT.

## Key concepts

- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/3259 - Generalized and Personalized Federated Learning with Black-Box Foundation Models via Orthogonal Transformations]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kong, Eun Gyung, Yeom, Jewon, Jeon, Yonghoon, Kim, Taesup

