---
doc_type: source
venue: CVPR 2026
paper_index: 362
---

# 0362. Teacher-Guided Routing for Sparse Vision Mixture-of-Experts

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kada_Teacher-Guided_Routing_for_Sparse_Vision_Mixture-of-Experts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kada_Teacher-Guided_Routing_for_Sparse_Vision_Mixture-of-Experts_CVPR_2026_paper.pdf
- Authors: Kada, Masahiro, Yoshihashi, Ryota, Ikehata, Satoshi, Kawakami, Rei, Sato, Ikuro
- Local PDF: not downloaded

## Linked summary

- [[summaries/0362 - Teacher-Guided Routing for Sparse Vision Mixture-of-Experts]]

## Concepts

- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Abstract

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

