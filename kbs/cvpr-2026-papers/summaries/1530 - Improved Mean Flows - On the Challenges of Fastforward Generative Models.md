---
doc_type: short
full_text: sources/1530 - Improved Mean Flows - On the Challenges of Fastforward Generative Models.md
---

# 1530. Improved Mean Flows: On the Challenges of Fastforward Generative Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Improved Mean Flows: On the Challenges of Fastforward Generative Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Geng_Improved_Mean_Flows_On_the_Challenges_of_Fastforward_Generative_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Geng_Improved_Mean_Flows_On_the_Challenges_of_Fastforward_Generative_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

MeanFlow (MF) has recently been established as a framework for one-step generative modeling.
However, its "fastforward" nature introduces key challenges in both the training objective and the
guidance mechanism. First, the original MF's training target depends not only on the underlying
ground-truth fields but also on the network itself. To address this issue, we recast the objective
as a loss on the instantaneous velocity v, re-parameterized by a network that predicts the average
velocity u. Our reformulation yields a more standard regression problem and improves the training
stability. Second, the original MF fixes the classifier-free guidance scale during training, which
sacrifices flexibility. We tackle this issue by formulating guidance as explicit conditioning
variables, thereby retaining flexibility at test time. The diverse conditions are processed through
in-context conditioning, which reduces model size and benefits performance. Overall, our improved
MeanFlow (iMF) method, trained entirely from scratch, achieves 1.72 FID with a single function
evaluation (1-NFE) on ImageNet 256x256. iMF substantially outperforms prior methods of this kind and
closes the gap with multi-step methods while using no distillation. We hope our work will further
advance fastforward generative modeling as a stand-alone paradigm.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]

## Source note

- [[sources/1530 - Improved Mean Flows - On the Challenges of Fastforward Generative Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Geng, Zhengyang, Lu, Yiyang, Wu, Zongze, Shechtman, Eli, Kolter, J. Zico, He, Kaiming

