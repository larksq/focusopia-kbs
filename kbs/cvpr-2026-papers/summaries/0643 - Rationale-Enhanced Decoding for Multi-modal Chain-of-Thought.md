---
doc_type: short
full_text: sources/0643 - Rationale-Enhanced Decoding for Multi-modal Chain-of-Thought.md
---

# 0643. Rationale-Enhanced Decoding for Multi-modal Chain-of-Thought

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rationale-Enhanced Decoding for Multi-modal Chain-of-Thought
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yamaguchi_Rationale-Enhanced_Decoding_for_Multi-modal_Chain-of-Thought_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yamaguchi_Rationale-Enhanced_Decoding_for_Multi-modal_Chain-of-Thought_CVPR_2026_paper.pdf

## Abstract-backed summary

Large vision-language models (LVLMs) have demonstrated remarkable capabilities by integrating
pre-trained vision encoders with large language models (LLMs). Similar to single-modal LLMs,
chain-of-thought (CoT) prompting has been adapted for LVLMs to enhance multi-modal reasoning by
generating intermediate rationales based on visual and textual inputs. While CoT is assumed to
improve grounding and accuracy in LVLMs, our experiments reveal a key challenge: existing LVLMs
often ignore the contents of generated rationales in CoT reasoning. To address this, we re-formulate
multi-modal CoT reasoning as a KL-constrained reward maximization focused on rationale-conditional
log-likelihood. As the optimal solution, we propose rationale-enhanced decoding (RED), a novel
plug-and-play inference-time decoding strategy. RED harmonizes visual and rationale information by
multiplying distinct image-conditional and rationale-conditional next token distributions. Extensive
experiments show that RED consistently and significantly improves reasoning over standard CoT and
other decoding methods across multiple benchmarks and LVLMs. Our work offers a practical and
effective approach to improve both the faithfulness and accuracy of CoT reasoning in LVLMs, paving
the way for more reliable rationale-grounded multi-modal systems.

## Key concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0643 - Rationale-Enhanced Decoding for Multi-modal Chain-of-Thought]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yamaguchi, Shin'ya, Nishida, Kosuke, Chijiwa, Daiki

