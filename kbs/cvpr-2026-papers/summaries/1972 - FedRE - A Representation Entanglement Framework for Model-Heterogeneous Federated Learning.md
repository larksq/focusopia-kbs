---
doc_type: short
full_text: sources/1972 - FedRE - A Representation Entanglement Framework for Model-Heterogeneous Federated Learning.md
---

# 1972. FedRE: A Representation Entanglement Framework for Model-Heterogeneous Federated Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** FedRE: A Representation Entanglement Framework for Model-Heterogeneous Federated Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yao_FedRE_A_Representation_Entanglement_Framework_for_Model-Heterogeneous_Federated_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yao_FedRE_A_Representation_Entanglement_Framework_for_Model-Heterogeneous_Federated_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Federated learning (FL) enables collaborative training across clients while preserving privacy.
While most existing FL methods assume homogeneous model architectures, client heterogeneity in both
data and resources makes this assumption impractical, thus motivating model-heterogeneous FL. To
address this problem, we propose Federated Representation Entanglement (FedRE), a framework built
upon a novel form of client knowledge termed entangled representation. Specifically, each client
aggregates its local representations into a single entangled representation using normalized random
weights, and then applies the same weights to integrate the corresponding one-hot label encodings
into an entangled-label encoding. Both are subsequently uploaded to the server to train a global
classifier. During training, each entangled representation is supervised across categories via its
entangled-label encoding, while random weights are re-sampled at each round to introduce diversity,
alleviating overconfidence in the global classifier and yielding smoother decision boundaries.
Moreover, each client uploads a single entangled representation along with its entangled-label
encoding, mitigating the risk of representation inversion attacks and reducing communication
overhead. Extensive experiments demonstrate that FedRE achieves an effective trade-off among model
performance, privacy protection, and communication overhead. The codes are available at
https://github.com/AIResearch-Group/FedRE.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/1972 - FedRE - A Representation Entanglement Framework for Model-Heterogeneous Federated Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yao, Yuan, Wang, Lixu, Wu, Jiaqi, Song, Jin, Chen, Simin, Wang, Zehua, Tian, Zijian, Chen, Wei, Li, Huixia, Li, Xiaoxiao

