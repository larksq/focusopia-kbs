---
doc_type: short
full_text: sources/3480 - Enhancing Video Vision Language Model with Hippocampal Sensing.md
---

# 3480. Enhancing Video Vision Language Model with Hippocampal Sensing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Enhancing Video Vision Language Model with Hippocampal Sensing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cao_Enhancing_Video_Vision_Language_Model_with_Hippocampal_Sensing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cao_Enhancing_Video_Vision_Language_Model_with_Hippocampal_Sensing_CVPR_2026_paper.pdf

## Abstract-backed summary

Current video vision language models (VLMs) process information passively, lacking the ability to
dynamically plan their analysis or perform joint reasoning across crucial modalities such as video
and audio. To address this, we introduce Hippocampal Sensing (HippoSense), a learning paradigm
inspired by hippocampus that shifts the focus from temporal predictive sensing to cross-modal
predictive sensing. The core objective of HippoSense is to train the model to anticipate current
status's audio-caption summarizations from video and vice versa. We present HippoVLM, a video VLM
that operationalizes this paradigm. Instead of passively ingesting all data, HippoVLM actively
reasons about its information needs using Chain-of-Thought (CoT). Our training process is twofold:
we first finetune HippoVLM with HippoSense, and then apply a novel contrastive Reinforcement
Learning (RL) algorithm, Video-Audio Negative-aware Optimization (VANAO), to optimize this selective
co-reasoning process. This approach proves highly effective: despite their significantly smaller
size, our HippoVLM model achieve competitive performance to massive MLLMs like GPT-4o and Gemini 1.5
Pro on multiple video VQA benchmarks.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3480 - Enhancing Video Vision Language Model with Hippocampal Sensing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cao, Xu

