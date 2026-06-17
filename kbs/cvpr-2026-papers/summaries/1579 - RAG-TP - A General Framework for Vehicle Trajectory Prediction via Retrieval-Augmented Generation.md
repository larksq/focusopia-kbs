---
doc_type: short
full_text: sources/1579 - RAG-TP - A General Framework for Vehicle Trajectory Prediction via Retrieval-Augmented Generation.md
---

# 1579. RAG-TP: A General Framework for Vehicle Trajectory Prediction via Retrieval-Augmented Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** RAG-TP: A General Framework for Vehicle Trajectory Prediction via Retrieval-Augmented Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_RAG-TP_A_General_Framework_for_Vehicle_Trajectory_Prediction_via_Retrieval-Augmented_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_RAG-TP_A_General_Framework_for_Vehicle_Trajectory_Prediction_via_Retrieval-Augmented_CVPR_2026_paper.pdf

## Abstract-backed summary

Vehicle trajectory prediction is critical for safe and efficient autonomous driving. However, its
generalization and scalability are hindered by heavy reliance on real-time, online priors. To break
this bottleneck, we introduce RAG-TP, a framework reframing the problem from relying on uncertain
online perception to retrieving from a large-scale, structured knowledge base. RAG-TP enhances
inference-time predictions by dynamically querying a heterogeneous knowledge base rich with scene
topologies and motion patterns, using retrieved historical experiences as priors. We further design
a dynamic fusion module based on a novel Retrieval-Driven Mixture-of-Experts (MoE). Unlike
conventional parametric designs, this mechanism dynamically treats retrieved knowledge units as
experts, weighting and integrating them via cross-attention to generate a dense context for final
multi-modal trajectory decoding. By decoupling online inference from offline knowledge, this
approach grounds predictions in a vast structured database, mitigating model hallucination,
compensating for unreliable priors, and significantly enhancing robustness and domain adaptation.
Extensive experiments show RAG-TP achieves excellent performance in map-based and map-free settings,
demonstrating highly competitive results against specialized map-free methods while performing on
par with state-of-the-art (SOTA) map-based models. It demonstrates significant advantages,
particularly in cross-domain and zero-shot generalization. Our work provides a promising technical
pathway toward building scalable and robust prediction systems for autonomous driving.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]

## Source note

- [[sources/1579 - RAG-TP - A General Framework for Vehicle Trajectory Prediction via Retrieval-Augmented Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Ziyi, Zhang, Yang, Tang, Guijian, Zhang, Chao, Zhang, Shibo, Li, Xueqiong, Yang, Shaowu

