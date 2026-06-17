---
doc_type: source
venue: CVPR 2026
paper_index: 1145
---

# 1145. See, Think, Act: Teaching Multimodal Agents to Effectively Interact with GUI by Identifying Toggles

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_See_Think_Act_Teaching_Multimodal_Agents_to_Effectively_Interact_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_See_Think_Act_Teaching_Multimodal_Agents_to_Effectively_Interact_with_CVPR_2026_paper.pdf
- Authors: Wu, Zongru, Mao, Rui, Tian, Zhiyuan, Cheng, Pengzhou, Ju, Tianjie, Wu, Zheng, Dong, Lingzhong, Sheng, Haiyue, Zhang, Zhuosheng, Liu, Gongshen
- Local PDF: not downloaded

## Linked summary

- [[summaries/1145 - See, Think, Act - Teaching Multimodal Agents to Effectively Interact with GUI by Identifying Toggles]]

## Concepts

- [[concepts/computer-using-agents|Computer-Using Agents]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

The advent of multimodal agents facilitates effective interaction within graphical user interface
(GUI), especially in ubiquitous GUI control. However, their inability to reliably execute toggle
control instructions remains a key bottleneck. To investigate this, we construct a state control
benchmark with binary toggle instructions derived from public datasets. Evaluation results of
existing agents demonstrate their notable unreliability, particularly when the current toggle state
already matches the desired state. To address the challenge, we propose State-aware Reasoning
(StaR), a multimodal reasoning method that enables agents to perceive the current toggle state,
infer the desired state from the instruction, and act accordingly. Experiments on four multimodal
agents demonstrate that StaR can improve toggle instruction execution accuracy by over 30%. Further
evaluations on three public agentic benchmarks show that StaR also enhances general agentic task
performance. Finally, evaluations on a dynamic environment highlight the potential of StaR for
real-world applications. Code and benchmark: https://github.com/ZrW00/StaR.

