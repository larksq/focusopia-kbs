---
doc_type: source
venue: CVPR 2026
paper_index: 541
---

# 0541. ORCA: Orchestrated Reasoning with Collaborative Agents for Document Visual Question Answering

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lassoued_ORCA_Orchestrated_Reasoning_with_Collaborative_Agents_for_Document_Visual_Question_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lassoued_ORCA_Orchestrated_Reasoning_with_Collaborative_Agents_for_Document_Visual_Question_CVPR_2026_paper.pdf
- Authors: Lassoued, Aymen, Souibgui, Mohamed Ali, Kessentini, Yousri
- Local PDF: not downloaded

## Linked summary

- [[summaries/0541 - ORCA - Orchestrated Reasoning with Collaborative Agents for Document Visual Question Answering]]

## Concepts

- [[concepts/document-understanding|Document Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Document Visual Question Answering (DocVQA) remains challenging for existing Vision-Language Models
(VLMs), especially under complex reasoning and multi-step workflows. Current approaches struggle to
decompose intricate questions into manageable sub-tasks and often fail to leverage specialized
processing paths for different document elements. We present ORCA: Orchestrated Reasoning with
Collaborative Agents for Document Visual Question Answering, a novel multi-agent framework that
addresses these limitations through strategic agent coordination and iterative refinement. ORCA
begins with a reasoning agent that decomposes queries into logical steps, followed by a routing
mechanism that activates task-specific agents from a specialized agent dock. Our framework leverages
a set of specialized AI agents, each dedicated to a distinct modality, enabling fine-grained
understanding and collaborative reasoning across diverse document components. To ensure answer
reliability, ORCA employs a debate mechanism with stress-testing, and when necessary, a
thesis-antithesis adjudication process. This is followed by a sanity checker to ensure format
consistency. Extensive experiments on three benchmarks demonstrate that our approach achieves
significant improvements over state-of-the-art methods, establishing a new paradigm for
collaborative agent systems in vision-language reasoning.

