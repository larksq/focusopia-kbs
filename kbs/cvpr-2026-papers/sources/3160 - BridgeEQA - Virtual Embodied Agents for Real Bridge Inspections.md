---
doc_type: source
venue: CVPR 2026
paper_index: 3160
---

# 3160. BridgeEQA: Virtual Embodied Agents for Real Bridge Inspections

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Varghese_BridgeEQA_Virtual_Embodied_Agents_for_Real_Bridge_Inspections_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Varghese_BridgeEQA_Virtual_Embodied_Agents_for_Real_Bridge_Inspections_CVPR_2026_paper.pdf
- Authors: Varghese, Subin, Gao, Joshua, Rahman, Asad Ur, Hoskere, Vedhus
- Local PDF: not downloaded

## Linked summary

- [[summaries/3160 - BridgeEQA - Virtual Embodied Agents for Real Bridge Inspections]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Abstract

Deploying embodied agents that can answer questions about their surroundings in realistic real-world
settings remains difficult, partly due to the scarcity of benchmarks for episodic memory Embodied
Question Answering (EQA). Inspired by the challenges of infrastructure inspections, we propose
Inspection EQA as a compelling problem class for advancing episodic memory EQA, as it demands
multi-scale reasoning and long-range spatial understanding, while offering standardized evaluation,
professional inspection reports as grounding, and egocentric imagery. We introduce BridgeEQA, a
benchmark of 2,200 open-vocabulary question-answer pairs (in the style of OpenEQA) grounded in
professional inspection reports across 200 real-world bridge scenes with 47.93 images on average per
scene. We further propose a new EQA metric Image Citation Relevance to evaluate the ability of a
model to cite relevant images. Evaluations of state-of-the-art vision-language models reveal
substantial performance gaps. To address this, we propose Embodied Memory Visual Reasoning (EMVR),
which formulates the inspection EQA task as a Markov decision process. EMVR shows strong performance
over the baselines. Code and dataset available at: https://drags99.github.io/bridge-eqa/

