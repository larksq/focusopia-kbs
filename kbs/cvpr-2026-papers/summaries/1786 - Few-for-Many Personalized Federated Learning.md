---
doc_type: short
full_text: sources/1786 - Few-for-Many Personalized Federated Learning.md
---

# 1786. Few-for-Many Personalized Federated Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Few-for-Many Personalized Federated Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_Few-for-Many_Personalized_Federated_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_Few-for-Many_Personalized_Federated_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Personalized Federated Learning (PFL) aims to train customized models for clients with highly
heterogeneous data distributions while preserving data privacy. Existing approaches often rely on
heuristics like clustering or model interpolation, which lack principled mechanisms for balancing
heterogeneous client objectives. Serving M clients with distinct data distributions is inherently a
multi-objective optimization problem, where achieving optimal personalization ideally requires M
distinct models on the Pareto front. However, maintaining M separate models poses significant
scalability challenges in federated settings with hundreds or thousands of clients. To address this
challenge, we reformulate PFL as a few-for-many optimization problem that maintains only K shared
server models (K << M) to collectively serve all M clients. We prove that this framework achieves
near-optimal personalization: the approximation error diminishes as K increases and each client's
model converges to each client's optimum as data grows. Building on this reformulation, we propose
FedFew, a practical algorithm that jointly optimizes the K server models through efficient
gradient-based updates. Unlike clustering-based approaches that require manual client partitioning
or interpolation-based methods that demand careful hyperparameter tuning, FedFew automatically
discovers the optimal model diversity through its optimization process. Experiments across vision,
NLP, and real-world medical imaging datasets demonstrate that FedFew, with just 3 models,
consistently outperforms other state-of-the-art approaches. Code is available at
https://github.com/pgg3/FedFew.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/1786 - Few-for-Many Personalized Federated Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Ping, Zhang, Tiantian, Lin, Xi, Li, Xiang, Tang, Zhi-Ri, Zhang, Qingfu

