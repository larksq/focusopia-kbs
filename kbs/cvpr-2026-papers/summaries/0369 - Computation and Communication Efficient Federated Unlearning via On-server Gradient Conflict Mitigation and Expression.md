---
doc_type: short
full_text: sources/0369 - Computation and Communication Efficient Federated Unlearning via On-server Gradient Conflict Mitigation and Expression.md
---

# 0369. Computation and Communication Efficient Federated Unlearning via On-server Gradient Conflict Mitigation and Expression

**Source type:** CVPR 2026 accepted paper
**Paper title:** Computation and Communication Efficient Federated Unlearning via On-server Gradient Conflict Mitigation and Expression
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nguyen_Computation_and_Communication_Efficient_Federated_Unlearning_via_On-server_Gradient_Conflict_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nguyen_Computation_and_Communication_Efficient_Federated_Unlearning_via_On-server_Gradient_Conflict_CVPR_2026_paper.pdf

## Abstract-backed summary

Federated Unlearning (FUL) aims to remove specific participants' data contributions from a trained
Federated Learning model, thereby ensuring data privacy and compliance with regulatory requirements.
Despite its potential, progress in FUL has been limited due to several challenges, including the
cross-client knowledge inaccessibility and high computational and communication costs. To overcome
these challenges, we propose Federated On-server Unlearning (FOUL), a novel framework that comprises
two key stages. The learning-to-unlearn stage serves as a preparatory learning phase, during which
the model identifies and encodes the key features associated with the forget clients. This stage is
communication-efficient and establishes the basis for the subsequent unlearning process.
Subsequently, on-server knowledge aggregation phase aims to perform the unlearning process at the
server without requiring access to client data, thereby preserving both efficiency and privacy. We
introduce a new data setting for FUL, which enables a more transparent and rigorous evaluation of
unlearning. To highlight the effectiveness of our approach, we propose a novel evaluation metric
termed time-to-forget, which measures how quickly the model achieves optimal unlearning performance.
Extensive experiments conducted on three datasets under various unlearning scenarios demonstrate
that FOUL outperforms the Retraining in FUL. Moreover, FOUL achieves competitive or superior results
with significantly reduced time-to-forget, while maintaining low communication and computation
costs.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/0369 - Computation and Communication Efficient Federated Unlearning via On-server Gradient Conflict Mitigation and Expression]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nguyen, Minh-Duong, Wanasekara, Senura, Nguyen, Le-Tuan, Pham, Quoc-Viet, Yong, Ken-Tye, Tran, Nguyen H., Le, Dung D.

