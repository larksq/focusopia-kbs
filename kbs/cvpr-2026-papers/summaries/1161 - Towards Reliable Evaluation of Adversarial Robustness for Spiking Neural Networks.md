---
doc_type: short
full_text: sources/1161 - Towards Reliable Evaluation of Adversarial Robustness for Spiking Neural Networks.md
---

# 1161. Towards Reliable Evaluation of Adversarial Robustness for Spiking Neural Networks

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Reliable Evaluation of Adversarial Robustness for Spiking Neural Networks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Towards_Reliable_Evaluation_of_Adversarial_Robustness_for_Spiking_Neural_Networks_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Towards_Reliable_Evaluation_of_Adversarial_Robustness_for_Spiking_Neural_Networks_CVPR_2026_paper.pdf

## Abstract-backed summary

Spiking Neural Networks (SNNs) utilize spike-based activations to mimic the brain's energy-efficient
information processing. However, the binary and discontinuous nature of spike activations causes
vanishing gradients, making adversarial robustness evaluation via gradient descent unreliable. While
improved surrogate gradient methods have been proposed, their effectiveness under strong adversarial
attacks remains unclear. We propose a more reliable framework for evaluating SNN adversarial
robustness. We theoretically analyze the degree of gradient vanishing in surrogate gradients and
introduce the Adaptive Sharpness Surrogate Gradient (ASSG), which adaptively evolves the shape of
the surrogate function according to the input distribution during attack iterations, thereby
enhancing gradient accuracy while mitigating gradient vanishing. In addition, we design an
adversarial attack with adaptive step size under the L_infinity constraint--Stable Adaptive
Projected Gradient Descent (SA-PGD), achieving faster and more stable convergence under imprecise
gradients. Extensive experiments show that our approach substantially increases attack success rates
across diverse adversarial training schemes, SNN architectures and neuron models, providing a more
generalized and reliable evaluation of SNN adversarial robustness. The experimental results further
reveal that the robustness of current SNNs has been significantly overestimated and highlighting the
need for more dependable adversarial training methods. The code is released at
https://github.com/craree/ASSG-SNNs-Robustness-Evaluation

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/event-cameras|Event Cameras]]

## Source note

- [[sources/1161 - Towards Reliable Evaluation of Adversarial Robustness for Spiking Neural Networks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Jihang, Zhao, Dongcheng, Chen, Ruolin, Zhang, Qian, Zeng, Yi

