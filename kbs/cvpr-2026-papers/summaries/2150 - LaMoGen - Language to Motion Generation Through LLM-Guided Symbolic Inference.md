---
doc_type: short
full_text: sources/2150 - LaMoGen - Language to Motion Generation Through LLM-Guided Symbolic Inference.md
---

# 2150. LaMoGen: Language to Motion Generation Through LLM-Guided Symbolic Inference

**Source type:** CVPR 2026 accepted paper
**Paper title:** LaMoGen: Language to Motion Generation Through LLM-Guided Symbolic Inference
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_LaMoGen_Language_to_Motion_Generation_Through_LLM-Guided_Symbolic_Inference_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_LaMoGen_Language_to_Motion_Generation_Through_LLM-Guided_Symbolic_Inference_CVPR_2026_paper.pdf

## Abstract-backed summary

Human motion is highly expressive and naturally aligned with language, yet prevailing methods
relying heavily on joint text-motion embeddings struggle to synthesize temporally accurate, detailed
motions and often lack explainability. To address these limitations, we introduce LabanLite, a
motion representation developed by adapting and extending the Labanotation system. Unlike black-box
text-motion embeddings, LabanLite encodes each atomic body-part action (e.g., a single left-foot
step) as a discrete Laban symbol paired with a textual template. This abstraction decomposes complex
motions into interpretable symbol sequences and body-part instructions, establishing a symbolic link
between high-level language and low-level motion trajectories. Building on LabanLite, we present
LaMoGen, a Text-to-LabanLite-to-Motion Generation framework that enables large language models
(LLMs) to compose motion sequences through symbolic reasoning. The LLM interprets motion patterns,
relates them to textual descriptions, and recombines symbols into executable plans, producing
motions that are both interpretable and linguistically grounded. To support rigorous evaluation, we
introduce a Labanotation-based benchmark with structured description-motion pairs and three metrics
that jointly measure text-motion alignment across symbolic, temporal, and harmony dimensions.
Experiments demonstrate that LaMoGen establishes a new baseline for both interpretability and
controllability, outperforming prior methods on our benchmark and two public datasets. These results
highlight the advantages of symbolic reasoning and agent-based design for language-driven motion
synthesis.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2150 - LaMoGen - Language to Motion Generation Through LLM-Guided Symbolic Inference]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Junkun, Au, Ho Yin, Xiang, Jingyu, Chen, Jie

