---
doc_type: short
full_text: sources/0036 - LAR-MoE - Latent-Aligned Routing for Mixture of Experts in Robotic Imitation Learning.md
---

# 0036. LAR-MoE: Latent-Aligned Routing for Mixture of Experts in Robotic Imitation Learning

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** LAR-MoE: Latent-Aligned Routing for Mixture of Experts in Robotic Imitation Learning
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.08476v1
- PDF: https://arxiv.org/pdf/2603.08476v1

## Abstract-backed summary

Imitation learning enables robots to acquire manipulation skills from demonstrations, yet deploying
a policy across tasks with heterogeneous dynamics remains challenging, as models tend to average
over distinct behavioral modes present in the demonstrations. Mixture-of-Experts (MoE) architectures
address this by activating specialized subnetworks, but requires meaningful skill decompositions for
expert routing. We introduce Latent-Aligned Routing for Mixture of Experts (LAR-MoE), a two-stage
framework that decouples unsupervised skill discovery from policy learning. In pre-training, we
learn a joint latent representation between observations and future actions through student-teacher
co-training. In a post-training stage, the expert routing is regularized to follow the structure of
the learned latent space, preventing expert collapse while maintaining parameter efficiency. We
evaluate LAR-MoE in simulation and on hardware. On the LIBERO benchmark, our method achieves a 95.2%
average success rate with 150M parameters. On a surgical bowel grasping and retraction task, LAR-MoE
matches a supervised MoE baseline without requiring any phase annotations, and transfers zero-shot
to ex vivo porcine tissue. Our findings suggest that latent-aligned routing provides a principled
alternative to supervised skill decomposition, enabling structured expert specialization from
unlabeled demonstrations.

## Key concepts

- [[concepts/activating-specialized-subnetworks-but|Activating Specialized Subnetworks But]]
- [[concepts/aligned-routing|Aligned Routing]]
- [[concepts/aligned-routing-mixture|Aligned Routing Mixture]]
- [[concepts/aligned-routing-mixture-experts|Aligned Routing Mixture Experts]]

## Source note

- [[sources/0036 - LAR-MoE - Latent-Aligned Routing for Mixture of Experts in Robotic Imitation Learning]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Ariel Rodriguez, Chenpan Li, Lorenzo Mazza, Rayan Younis, Ortrun Hellig, Sebastian Bodenstedt, Martin Wagner, Stefanie Speidel

