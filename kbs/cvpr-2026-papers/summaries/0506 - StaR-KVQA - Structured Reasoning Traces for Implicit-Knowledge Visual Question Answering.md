---
doc_type: short
full_text: sources/0506 - StaR-KVQA - Structured Reasoning Traces for Implicit-Knowledge Visual Question Answering.md
---

# 0506. StaR-KVQA: Structured Reasoning Traces for Implicit-Knowledge Visual Question Answering

**Source type:** CVPR 2026 accepted paper
**Paper title:** StaR-KVQA: Structured Reasoning Traces for Implicit-Knowledge Visual Question Answering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wen_StaR-KVQA_Structured_Reasoning_Traces_for_Implicit-Knowledge_Visual_Question_Answering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wen_StaR-KVQA_Structured_Reasoning_Traces_for_Implicit-Knowledge_Visual_Question_Answering_CVPR_2026_paper.pdf

## Abstract-backed summary

Knowledge-based Visual Question Answering (KVQA) requires models to ground entities in images and
reason over factual knowledge. Recent work has introduced its implicit-knowledge variant, IK-KVQA,
where a multimodal large language model (MLLM) is the sole knowledge source and answers are produced
without external retrieval. Existing IK-KVQA approaches, however, are typically trained with
answer-only supervision: reasoning remains implicit, justifications are often weak or inconsistent,
and generalization after standard supervised fine-tuning (SFT) can be brittle. We propose StaR-KVQA,
a framework that equips IK-KVQA with dual-path structured reasoning traces--symbolic relation paths
over text and vision together with path-grounded natural-language explanations--to provide a
stronger inductive bias than generic answer-only supervision. These traces act as modality-aware
scaffolds that guide the model toward relevant entities and attributes, offering more structure than
generic chain-of-thought supervision while not constraining reasoning to any single fixed path. With
a single open-source MLLM, StaR-KVQA constructs and selects traces to build an offline
trace-enriched dataset and then performs structure-aware self-distillation; no external retrievers,
verifiers, or curated knowledge bases are used, and inference is a single autoregressive pass.
Across benchmarks, StaR-KVQA consistently improves both answer accuracy and the transparency of
intermediate reasoning, achieving up to +11.3% higher answer accuracy on OK-VQA over the strongest
baseline.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0506 - StaR-KVQA - Structured Reasoning Traces for Implicit-Knowledge Visual Question Answering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wen, Zhihao, Wei, Wenkang, Fang, Yuan, Yu, Xingtong, Zhang, Hui, Zhu, Weicheng, Zhang, Xin

