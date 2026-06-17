---
doc_type: short
full_text: sources/1503 - ProxyFL - A Proxy-Guided Framework for Federated Semi-Supervised Learning.md
---

# 1503. ProxyFL: A Proxy-Guided Framework for Federated Semi-Supervised Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** ProxyFL: A Proxy-Guided Framework for Federated Semi-Supervised Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_ProxyFL_A_Proxy-Guided_Framework_for_Federated_Semi-Supervised_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_ProxyFL_A_Proxy-Guided_Framework_for_Federated_Semi-Supervised_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Federated Semi-Supervised Learning (FSSL) aims to collaboratively train a global model across
clients by leveraging partially-annotated local data in a privacy-preserving manner. In FSSL, data
heterogeneity is a challenging issue, which exists both across clients and within clients. External
heterogeneity refers to the data distribution discrepancy across different clients, while internal
heterogeneity represents the mismatch between labeled and unlabeled data within clients. Most FSSL
methods typically design fixed or dynamic parameter aggregation strategies to collect client
knowledge on the server (external) and / or filter out low-confidence unlabeled samples to reduce
mistakes in local client (internal). But, the former is hard to precisely fit the ideal global
distribution via direct weights, and the latter results in fewer data participation into FL
training. To this end, we propose a proxy-guided framework called ProxyFL that focuses on
simultaneously mitigating external and internal heterogeneity via a unified proxy. I.e., we consider
the learnable weights of classifier as proxy to simulate the category distribution both locally and
globally. For external, we explicitly optimize global proxy against outliers instead of direct
weights; for internal, we re-include the discarded samples into training by a positive-negative
proxy pool to mitigate the impact of potentially-incorrect pseudo-labels. Insight experiments &
theoretical analysis show our significant performance and convergence in FSSL.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]

## Source note

- [[sources/1503 - ProxyFL - A Proxy-Guided Framework for Federated Semi-Supervised Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Duowen, Wang, Yan

