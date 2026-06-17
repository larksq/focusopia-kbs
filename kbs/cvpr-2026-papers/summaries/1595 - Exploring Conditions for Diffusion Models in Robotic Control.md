---
doc_type: short
full_text: sources/1595 - Exploring Conditions for Diffusion Models in Robotic Control.md
---

# 1595. Exploring Conditions for Diffusion Models in Robotic Control

**Source type:** CVPR 2026 accepted paper
**Paper title:** Exploring Conditions for Diffusion Models in Robotic Control
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shin_Exploring_Conditions_for_Diffusion_Models_in_Robotic_Control_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shin_Exploring_Conditions_for_Diffusion_Models_in_Robotic_Control_CVPR_2026_paper.pdf

## Abstract-backed summary

While pre-trained visual representations have significantly advanced imitation learning, they are
often task-agnostic as they remain frozen during policy learning. In this work, we explore
leveraging pre-trained text-to-image diffusion models to obtain task-adaptive visual representations
for robotic control, without fine-tuning the model itself. However, we find that naively applying
textual conditions--a successful strategy in other vision domains--yields minimal or even negative
gains in control tasks. We attribute this to the domain gap between the diffusion model's training
data and robotic control environments, leading us to argue for conditions that consider the
specific, dynamic visual information required for control. To this end, we propose ORCA, which
introduces learnable task prompts that adapt to the control environment and visual prompts that
capture fine-grained, frame-specific details. Through facilitating task-adaptive representations
with our newly devised conditions, our approach achieves state-of-the-art performance on various
robotic control benchmarks, significantly surpassing prior methods.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1595 - Exploring Conditions for Diffusion Models in Robotic Control]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shin, Heeseong, Heo, Byeongho, Han, Dongyoon, Kim, Seungryong, Kim, Taekyung

