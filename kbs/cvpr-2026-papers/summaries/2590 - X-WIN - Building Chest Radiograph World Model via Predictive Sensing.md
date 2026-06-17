---
doc_type: short
full_text: sources/2590 - X-WIN - Building Chest Radiograph World Model via Predictive Sensing.md
---

# 2590. X-WIN: Building Chest Radiograph World Model via Predictive Sensing

**Source type:** CVPR 2026 accepted paper
**Paper title:** X-WIN: Building Chest Radiograph World Model via Predictive Sensing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_X-WIN_Building_Chest_Radiograph_World_Model_via_Predictive_Sensing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_X-WIN_Building_Chest_Radiograph_World_Model_via_Predictive_Sensing_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2590 - X-WIN - Building Chest Radiograph World Model via Predictive Sensing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Zefan, Wang, Ge, Hendler, James, Kalra, Mannudeep K., Yan, Pingkun

