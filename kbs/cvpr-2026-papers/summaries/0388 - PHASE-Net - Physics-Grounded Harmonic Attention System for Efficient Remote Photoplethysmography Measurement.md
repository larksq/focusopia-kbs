---
doc_type: short
full_text: sources/0388 - PHASE-Net - Physics-Grounded Harmonic Attention System for Efficient Remote Photoplethysmography Measurement.md
---

# 0388. PHASE-Net: Physics-Grounded Harmonic Attention System for Efficient Remote Photoplethysmography Measurement

**Source type:** CVPR 2026 accepted paper
**Paper title:** PHASE-Net: Physics-Grounded Harmonic Attention System for Efficient Remote Photoplethysmography Measurement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_PHASE-Net_Physics-Grounded_Harmonic_Attention_System_for_Efficient_Remote_Photoplethysmography_Measurement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_PHASE-Net_Physics-Grounded_Harmonic_Attention_System_for_Efficient_Remote_Photoplethysmography_Measurement_CVPR_2026_paper.pdf

## Abstract-backed summary

Remote photoplethysmography (rPPG) measurement enables non-contact physiological monitoring but
suffers from accuracy degradation under head motion and illumination changes. Existing deep learning
methods are mostly heuristic and lack theoretical grounding, limiting robustness and
interpretability. In this work, we propose a physics-informed rPPG paradigm derived from the
Navier-Stokes equations of hemodynamics, showing that the pulse signal follows a second-order
dynamical system whose discrete solution naturally leads to a causal convolution, justifying the use
of a Temporal Convolutional Network (TCN). Based on this principle, we design the PHASE-Net, a
lightweight model with three key components: 1) Zero-FLOPs Axial Swapper module to swap or transpose
a few spatial channels to mix distant facial regions, boosting cross-region feature interaction
without changing temporal order; 2) Adaptive Spatial Filter to learn a soft spatial mask per frame
to highlight signal-rich areas and suppress noise for cleaner feature maps; and 3) Gated TCN, a
causal dilated TCN with gating that models long-range temporal dynamics for accurate pulse recovery.
Extensive experiments demonstrate that PHASE-Net achieves state-of-the-art performance and strong
efficiency, offering a theoretically grounded and deployment-ready rPPG solution.

## Key concepts

- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Source note

- [[sources/0388 - PHASE-Net - Physics-Grounded Harmonic Attention System for Efficient Remote Photoplethysmography Measurement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Bo, Guo, Dan, Cao, Junzhe, Xu, Yong, Zou, Bochao, Tan, Tao, Sun, Yue, Yu, Zitong

