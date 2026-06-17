---
doc_type: short
full_text: sources/2995 - NeuroSeg Meets DINOv3 - Transferring 2D Self-Supervised Visual Priors to 3D Neuron Segmentation via DINOv3 Initialization.md
---

# 2995. NeuroSeg Meets DINOv3: Transferring 2D Self-Supervised Visual Priors to 3D Neuron Segmentation via DINOv3 Initialization

**Source type:** CVPR 2026 accepted paper
**Paper title:** NeuroSeg Meets DINOv3: Transferring 2D Self-Supervised Visual Priors to 3D Neuron Segmentation via DINOv3 Initialization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/San_Cheng_NeuroSeg_Meets_DINOv3_Transferring_2D_Self-Supervised_Visual_Priors_to_3D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/San_Cheng_NeuroSeg_Meets_DINOv3_Transferring_2D_Self-Supervised_Visual_Priors_to_3D_CVPR_2026_paper.pdf

## Abstract-backed summary

2D visual foundation models, such as DINOv3, a self-supervised model trained on large-scale natural
images, have demonstrated strong zero-shot generalization, capturing rich global context and
fine-grained structural cues. However, an analogous 3D foundation model for downstream volumetric
neuroimaging remains lacking, largely due to the challenges of 3D image acquisition and the scarcity
of high-quality annotations. To address this gap, we propose to adapt the 2D visual representations
learned by DINOv3 to a 3D biomedical segmentation model, enabling more data-efficient and
morphologically faithful neuronal reconstruction. Specifically, we design an inflation-based
adaptation strategy that inflates 2D filters into 3D operators, preserving semantic priors from
DINOv3 while adapting to 3D neuronal volume patches. In addition, we introduce a topology-aware
skeleton loss to explicitly enforce structural fidelity of graph-based neuronal arbor
reconstruction. Extensive experiments on four neuronal imaging datasets, including two from
BigNeuron and two public datasets, NeuroFly and CWMBS, demonstrate consistent improvements in
reconstruction accuracy over SoTA methods, with average gains of 2.9% in Entire Structure Average,
2.8% in Different Structure Average, and 3.8% in Percentage of Different Structure.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/2995 - NeuroSeg Meets DINOv3 - Transferring 2D Self-Supervised Visual Priors to 3D Neuron Segmentation via DINOv3 Initialization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cheng, Yik San, Zhao, Runkai, Cai, Weidong

