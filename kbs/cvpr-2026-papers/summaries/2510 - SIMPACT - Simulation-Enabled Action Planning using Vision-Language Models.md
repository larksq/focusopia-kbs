---
doc_type: short
full_text: sources/2510 - SIMPACT - Simulation-Enabled Action Planning using Vision-Language Models.md
---

# 2510. SIMPACT: Simulation-Enabled Action Planning using Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** SIMPACT: Simulation-Enabled Action Planning using Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_SIMPACT_Simulation-Enabled_Action_Planning_using_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_SIMPACT_Simulation-Enabled_Action_Planning_using_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs) exhibit remarkable common-sense and semantic reasoning capabilities.
However, they lack a grounded understanding of physical dynamics. This limitation arises from
training VLMs on static internet-scale visual-language data that contain no causal interactions or
action-conditioned changes. Consequently, it remains challenging to leverage VLMs for fine-grained
robotic manipulation tasks that require physical understanding, reasoning, and corresponding action
planning. To overcome this, we present SIMPACT, a test-time, SIMulation-enabled ACTion Planning
framework that equips VLMs with physical reasoning through simulation-in-the-loop world modeling,
without requiring any additional training. From a single RGB-D observation, SIMPACT efficiently
constructs physics simulations, enabling the VLM to propose informed actions, observe simulated
rollouts, and iteratively refine its reasoning. By integrating language reasoning with physics
prediction, our simulation-enabled VLM can understand contact dynamics and action outcomes in a
physically grounded way. Our method demonstrates state-of-the-art performance on five challenging,
real-world rigid-body and deformable manipulation tasks that require fine-grained physical
reasoning, outperforming existing general-purpose robotic manipulation models. Our results
demonstrate that embedding physics understanding via efficient simulation into VLM reasoning at test
time offers a promising path towards generalizable embodied intelligence.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2510 - SIMPACT - Simulation-Enabled Action Planning using Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Haowen, Yao, Shaoxiong, Chen, Haonan, Gao, Jiawei, Mao, Jiayuan, Huang, Jia-Bin, Du, Yilun

