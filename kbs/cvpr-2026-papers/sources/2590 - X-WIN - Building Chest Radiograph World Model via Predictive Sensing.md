---
doc_type: source
venue: CVPR 2026
paper_index: 2590
---

# 2590. X-WIN: Building Chest Radiograph World Model via Predictive Sensing

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_X-WIN_Building_Chest_Radiograph_World_Model_via_Predictive_Sensing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_X-WIN_Building_Chest_Radiograph_World_Model_via_Predictive_Sensing_CVPR_2026_paper.pdf
- Authors: Yang, Zefan, Wang, Ge, Hendler, James, Kalra, Mannudeep K., Yan, Pingkun
- Local PDF: not downloaded

## Linked summary

- [[summaries/2590 - X-WIN - Building Chest Radiograph World Model via Predictive Sensing]]

## Concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/world-models|World Models]]

## Abstract

Chest X-ray radiography (CXR) is an essential medical imaging technique for disease diagnosis.
However, as 2D projectional images, CXRs are limited by structural superposition and hence fail to
capture 3D anatomies. This limitation makes representation learning and disease diagnosis
challenging. To address this challenge, we propose a novel CXR world model named X-WIN, which
distills volumetric knowledge from chest computed tomography (CT) by learning to predict its 2D
projections in latent space. The core idea is that a world model with internalized knowledge of 3D
anatomical structure can predict CXRs under various transformations in 3D space. During projection
prediction, we introduce an affinity-guided contrastive alignment loss that leverages mutual
similarities to capture rich, correlated information across projections from the same volume. To
improve model adaptability, we incorporate real CXRs into training through masked image modeling and
employ a domain classifier to encourage statistically similar representations for real and simulated
CXRs. Comprehensive experiments show that X-WIN outperforms existing foundation models on diverse
downstream tasks using linear probing and few-shot fine-tuning. X-WIN also demonstrates the ability
to render 2D projections for reconstructing a 3D CT volume.

