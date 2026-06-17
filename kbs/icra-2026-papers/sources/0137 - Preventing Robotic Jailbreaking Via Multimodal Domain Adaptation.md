---
doc_type: source
venue: ICRA 2026
paper_index: 137
---

# 0137. Preventing Robotic Jailbreaking Via Multimodal Domain Adaptation

## Provenance

- arXiv: http://arxiv.org/abs/2509.23281v1
- PDF: https://arxiv.org/pdf/2509.23281v1
- Authors: Francesco Marchiori, Rohan Sinha, Christopher Agia, Alexander Robey, George J. Pappas, Mauro Conti, Marco Pavone
- Local PDF: not downloaded

## Linked summary

- [[summaries/0137 - Preventing Robotic Jailbreaking Via Multimodal Domain Adaptation]]

## Concepts

- [[concepts/address-this|Address This]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/but-remain|But Remain]]
- [[concepts/robotic-applications|Robotic Applications]]

## Abstract

Large Language Models (LLMs) and Vision-Language Models (VLMs) are increasingly deployed in robotic
environments but remain vulnerable to jailbreaking attacks that bypass safety mechanisms and drive
unsafe or physically harmful behaviors in the real world. Data-driven defenses such as jailbreak
classifiers show promise, yet they struggle to generalize in domains where specialized datasets are
scarce, limiting their effectiveness in robotics and other safety-critical contexts. To address this
gap, we introduce J-DAPT, a lightweight framework for multimodal jailbreak detection through
attention-based fusion and domain adaptation. J-DAPT integrates textual and visual embeddings to
capture both semantic intent and environmental grounding, while aligning general-purpose jailbreak
datasets with domain-specific reference data. Evaluations across autonomous driving, maritime
robotics, and quadruped navigation show that J-DAPT boosts detection accuracy to nearly 100% with
minimal overhead. These results demonstrate that J-DAPT provides a practical defense for securing
VLMs in robotic applications. Additional materials are made available at: https://j-dapt.github.io.

