---
doc_type: short
full_text: sources/1851 - FedRAC - Rolling Submodel Allocation for Collaborative Fairness in Federated Learning.md
---

# 1851. FedRAC: Rolling Submodel Allocation for Collaborative Fairness in Federated Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** FedRAC: Rolling Submodel Allocation for Collaborative Fairness in Federated Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_FedRAC_Rolling_Submodel_Allocation_for_Collaborative_Fairness_in_Federated_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_FedRAC_Rolling_Submodel_Allocation_for_Collaborative_Fairness_in_Federated_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Collaborative fairness in federated learning ensures that clients are rewarded according to their
contributions, thereby fostering long-term participation among clients. However, existing methods
often under-reward low-contributing clients in the early training stage and neglect critical issues
(consistency across local models or unequal neuron training frequencies in the global model),
leading to degraded performance. To address these issues, we propose FedRAC, a novel Federated
learning framework employing Rolling submodel Allocation for Collaborative fairness, without
compromising the global model performance. First, we design a dynamic reputation calculation module
with a theoretical fairness guarantee to generate reputations matching clients' contributions. It
adjusts their reputations dynamically during training, ensuring low-contribution clients access
better models in the early stages for adequate training. Second, we propose a rolling submodel
allocation module that assigns high-performance submodels to clients with high reputations. This
module prioritizes low-frequency neurons during allocation and is supported by theoretical
convergence guarantees, ensuring that all neurons in the global model are fully trained. Extensive
experiments are conducted on four public datasets to confirm the advantages of our method in terms
of fairness and model accuracy. The source code is available at
https://github.com/ZiHuiWangpcl1/FedRAC.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/1851 - FedRAC - Rolling Submodel Allocation for Collaborative Fairness in Federated Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zihui, Fu, Yuhang, Du, Mengmeng, Yuan, Zhimin, Liu, Yachen, Liao, Weisheng, Wang, Kaiyu, Wang, Zheng

