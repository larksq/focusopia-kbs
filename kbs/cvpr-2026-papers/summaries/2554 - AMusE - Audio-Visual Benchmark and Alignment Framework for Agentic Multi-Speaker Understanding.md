---
doc_type: short
full_text: sources/2554 - AMusE - Audio-Visual Benchmark and Alignment Framework for Agentic Multi-Speaker Understanding.md
---

# 2554. AMusE: Audio-Visual Benchmark and Alignment Framework for Agentic Multi-Speaker Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** AMusE: Audio-Visual Benchmark and Alignment Framework for Agentic Multi-Speaker Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chowdhury_AMusE_Audio-Visual_Benchmark_and_Alignment_Framework_for_Agentic_Multi-Speaker_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chowdhury_AMusE_Audio-Visual_Benchmark_and_Alignment_Framework_for_Agentic_Multi-Speaker_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent multimodal large language models (MLLMs) such as GPT-4o and Qwen3-Omni show strong perception
but struggle in multi-speaker, dialogue-centric settings that demand agentic reasoning, tracking who
speaks, maintaining roles, and grounding events across time. These scenarios are central to
multimodal audio-video understanding, where models must jointly reason over audio and visual streams
in applications such as conversational video assistants and meeting analytics. We introduce AMusE, a
benchmark designed around tasks that are inherently agentic, requiring models to decompose complex
audio-visual interactions into planning, grounding, and reflection steps. It evaluates MLLMs across
three modes: zero-shot, guided, and agentic, and six task families, including spatio-temporal
speaker grounding and multimodal dialogue summarization. Across all modes, current models exhibit
weak multi-speaker reasoning and inconsistent behavior under both non-agentic and agentic
evaluation. Motivated by the inherently agentic nature of these tasks and recent advances in LLM
agents, we propose RAFT, a data-efficient agentic alignment framework that integrates reward
optimization with intrinsic multimodal self-evaluation as reward and selective parameter adaptation
for data and parameter-efficient updates. Using RAFT, we achieve up to 39.52% relative improvement
in accuracy on our benchmark. Together, AMusE and RAFT provide a practical platform for examining
agentic reasoning in multimodal models and improving their capabilities.

## Key concepts

- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/2554 - AMusE - Audio-Visual Benchmark and Alignment Framework for Agentic Multi-Speaker Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chowdhury, Sanjoy, Yang, Karren D, Liu, Xudong, Faghri, Fartash, Vasu, Pavan Kumar Anasosalu, Tuzel, Oncel, Manocha, Dinesh, Li, Chun-Liang, Vemulapalli, Raviteja

