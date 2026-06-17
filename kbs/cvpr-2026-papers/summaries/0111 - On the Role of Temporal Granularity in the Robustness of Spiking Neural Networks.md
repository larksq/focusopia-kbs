---
doc_type: short
full_text: sources/0111 - On the Role of Temporal Granularity in the Robustness of Spiking Neural Networks.md
---

# 0111. On the Role of Temporal Granularity in the Robustness of Spiking Neural Networks

**Source type:** CVPR 2026 accepted paper
**Paper title:** On the Role of Temporal Granularity in the Robustness of Spiking Neural Networks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_On_the_Role_of_Temporal_Granularity_in_the_Robustness_of_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_On_the_Role_of_Temporal_Granularity_in_the_Robustness_of_CVPR_2026_paper.pdf

## Abstract-backed summary

As the third generation of neural networks, Spiking Neural Networks (SNNs) have demonstrated
remarkable potential across diverse applications owing to their unique temporal dynamics. In recent
years, analyzing the robustness of SNNs from a temporal perspective has become an emerging research
focus. However, most existing works examine only the overall temporal behavior of SNNs, typically
applying adversarial attacks that rely on time-averaged gradients. In this study, we revisit SNN
robustness through the lens of temporal granularity, emphasizing the distinct behaviors that occur
at individual time steps. We first introduce a Temporal Granularity Attack (TG-Attack), which
selectively perturbs gradients at specific time steps. This approach enables a finer-grained
evaluation of SNN robustness across time and demonstrates higher attack success rates than
traditional gradient-averaging methods. Furthermore, we theoretically show that the robustness of
SNNs at a given time step is determined by the Hessian of the input-output gradient at that step,
which we define as Temporal Sensitivity (TS). By calculating the Temporal Sensitivity Value (TSV)
for each time step, robustness can be effectively estimated without generating adversarial examples.
Finally, we propose a Temporal Granularity Regularization (TG-Reg) term that constrains the TSV
across all time steps, thereby improving the model's overall robustness. Experimental evaluations
confirm that our framework consistently outperforms existing state-of-the-art methods.

## Key concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/event-cameras|Event Cameras]]

## Source note

- [[sources/0111 - On the Role of Temporal Granularity in the Robustness of Spiking Neural Networks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Mengting, Gu, Shi, Lin, Peng, Ma, De, Tang, Huajin, Zheng, Qian, Pan, Gang

