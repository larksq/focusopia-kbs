---
doc_type: short
full_text: sources/0362 - Teacher-Guided Routing for Sparse Vision Mixture-of-Experts.md
---

# 0362. Teacher-Guided Routing for Sparse Vision Mixture-of-Experts

**Source type:** CVPR 2026 accepted paper
**Paper title:** Teacher-Guided Routing for Sparse Vision Mixture-of-Experts
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kada_Teacher-Guided_Routing_for_Sparse_Vision_Mixture-of-Experts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kada_Teacher-Guided_Routing_for_Sparse_Vision_Mixture-of-Experts_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent progress in deep learning has been driven by increasingly large-scale models, but the
resulting computational cost has become a critical bottleneck. Sparse Mixture of Experts (MoE)
offers an effective solution by activating only a small subset of experts for each input, achieving
high scalability without sacrificing inference speed. Although effective, sparse MoE training
exhibits characteristic optimization difficulties. Because the router receives informative gradients
only through the experts selected in the forward pass, it suffers from gradient blocking and obtains
little information from unselected routes. This limited, highly localized feedback makes it
difficult for the router to learn appropriate expert-selection scores and often leads to unstable
routing dynamics, such as fluctuating expert assignments during training. To address this issue, we
propose TGR-MoE: Teacher-Guided Routing for Sparse Vision Mixture-of-Experts, a simple yet effective
method that stabilizes router learning using supervision derived from a pretrained dense teacher
model. TGR-MoE constructs a teacher router from the teacher's intermediate representations and uses
its routing outputs as pseudo-supervision for the student router, suppressing frequent routing
fluctuations during training and enabling knowledge-guided expert selection from the early stages of
training. Extensive experiments on ImageNet-1K and CIFAR-100 demonstrate that TGR consistently
improves both accuracy and routing consistency, while maintaining stable training even under highly
sparse configurations.

## Key concepts

- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Source note

- [[sources/0362 - Teacher-Guided Routing for Sparse Vision Mixture-of-Experts]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kada, Masahiro, Yoshihashi, Ryota, Ikehata, Satoshi, Kawakami, Rei, Sato, Ikuro

