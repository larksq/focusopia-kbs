---
doc_type: source
venue: CVPR 2026
paper_index: 239
---

# 0239. Pose-guided Enriched Feature Learning for Federated-by-camera Person Re-identification

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Oh_Pose-guided_Enriched_Feature_Learning_for_Federated-by-camera_Person_Re-identification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Oh_Pose-guided_Enriched_Feature_Learning_for_Federated-by-camera_Person_Re-identification_CVPR_2026_paper.pdf
- Authors: Oh, JooHyung, Oh, Minyoung, Yoon, Sung Whan, Sim, Jae-Young
- Local PDF: not downloaded

## Linked summary

- [[summaries/0239 - Pose-guided Enriched Feature Learning for Federated-by-camera Person Re-identification]]

## Concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/person-re-identification|Person Re-Identification]]

## Abstract

Extending person re-identification (ReID) to a federated scenario has recently drawn attention due
to privacy concerns of individuals, but existing methods mostly assume sufficient diversity in pose
variations even within a decentralized client. We focus on a more realistic federated-by-camera
scenario, where each client corresponds to a single camera and thus captures only a sparse set of
poses. To enrich pose diversity, we propose a pose-guided enriched feature learning method that
explicitly augments pose-diverse samples. Specifically, a Pose-Extraction Module (PEM) disentangles
pose-relevant and pose-irrelevant feature components, where pose-relationship knowledge distillation
method helps identify the correct pose and semantic consistency maintenance method preserves
semantics even with pose changes. In addition, a compatibility regularization method ensures the PEM
to be compatible with the feature space of the global model. By recombining pose-relevant and
-irrelevant components across identities via PEM, our method synthesizes pose-swapped features,
thereby substantially enhances contrastive learning of ReID models. Extensive experiments on
Market1501 and MSMT17 under the federated-by-camera setting demonstrate that the proposed method
consistently outperforms federated ReID baselines and their conjunctions with the existing feature
augmentation methods; thus achieving state-of-the-art federated ReID performance.

