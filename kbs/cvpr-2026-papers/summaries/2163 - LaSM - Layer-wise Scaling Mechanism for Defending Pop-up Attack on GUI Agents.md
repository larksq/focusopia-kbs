---
doc_type: short
full_text: sources/2163 - LaSM - Layer-wise Scaling Mechanism for Defending Pop-up Attack on GUI Agents.md
---

# 2163. LaSM: Layer-wise Scaling Mechanism for Defending Pop-up Attack on GUI Agents

**Source type:** CVPR 2026 accepted paper
**Paper title:** LaSM: Layer-wise Scaling Mechanism for Defending Pop-up Attack on GUI Agents
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yan_LaSM_Layer-wise_Scaling_Mechanism_for_Defending_Pop-up_Attack_on_GUI_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yan_LaSM_Layer-wise_Scaling_Mechanism_for_Defending_Pop-up_Attack_on_GUI_CVPR_2026_paper.pdf

## Abstract-backed summary

Graphical user interface (GUI) agents built on multimodal large language models (MLLMs) have
recently demonstrated strong decision-making abilities in screen-based interaction tasks. However,
they remain highly vulnerable to pop-up-based environmental injection attacks, where malicious
visual elements divert model attention and lead to unsafe or incorrect actions. Existing defense
methods either require costly retraining or perform poorly under inductive interference. In this
work, we systematically study how such attacks alter the attention behavior of GUI agents and
uncover a layer-wise attention divergence pattern between correct and incorrect outputs. Based on
this insight, we propose LaSM, a Layer-wise Scaling Mechanism that selectively amplifies attention
and MLP modules in critical layers. LaSM improves the alignment between model saliency and
task-relevant regions without additional training. Extensive experiments across multiple datasets
demonstrate that our method significantly improves the defense success rate and exhibits strong
robustness, while having negligible impact on the model's general capabilities. Our findings reveal
that attention misalignment is a core vulnerability in MLLM agents and can be effectively addressed
through selective layer-wise modulation.

## Key concepts

- [[concepts/computer-using-agents|Computer-Using Agents]]
- [[concepts/gui-agents|GUI Agents]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/2163 - LaSM - Layer-wise Scaling Mechanism for Defending Pop-up Attack on GUI Agents]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yan, Zihe, Zhang, Zhuosheng, Gui, Jiaping, Liu, Gongshen

