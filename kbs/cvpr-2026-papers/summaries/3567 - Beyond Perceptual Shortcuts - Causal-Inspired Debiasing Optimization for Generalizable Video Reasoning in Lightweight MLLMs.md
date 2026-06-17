---
doc_type: short
full_text: sources/3567 - Beyond Perceptual Shortcuts - Causal-Inspired Debiasing Optimization for Generalizable Video Reasoning in Lightweight MLLMs.md
---

# 3567. Beyond Perceptual Shortcuts: Causal-Inspired Debiasing Optimization for Generalizable Video Reasoning in Lightweight MLLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Perceptual Shortcuts: Causal-Inspired Debiasing Optimization for Generalizable Video Reasoning in Lightweight MLLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Beyond_Perceptual_Shortcuts_Causal-Inspired_Debiasing_Optimization_for_Generalizable_Video_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Beyond_Perceptual_Shortcuts_Causal-Inspired_Debiasing_Optimization_for_Generalizable_Video_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Although reinforcement learning (RL) has significantly advanced reasoning capabilities in large
multimodal language models (MLLMs), its efficacy remains limited for lightweight models essential
for edge deployments. To address this issue, we leverage causal analysis and experiment to reveal
the underlying phenomenon of perceptual bias, demonstrating that RL-based fine-tuning compels
lightweight models to preferentially adopt perceptual shortcuts induced by data biases, rather than
developing genuine reasoning abilities. Motivated by this insight, we propose VideoThinker, a
causal-inspired framework that cultivates robust reasoning in lightweight models through a two-stage
debiasing process. First, the Bias Aware Training stage forges a dedicated "bias model" to embody
these shortcut behaviors. Then, the Causal Debiasing Policy Optimization (CDPO) algorithm fine-tunes
the primary model, employing an innovative repulsive objective to actively push it away from the
bias model's flawed logic while simultaneously pulling it toward correct, generalizable solutions.
Our model, VideoThinker-R1, establishes a new state-of-the-art in video reasoning efficiency. For
same-scale comparison, requiring no Supervised Fine-Tuning (SFT) and using only 1% of the training
data for RL, it surpasses VideoRFT-3B with a 3.2% average gain on widely-used benchmarks and a 7%
lead on VideoMME. For cross-scale comparison, it outperforms the larger Video-UTR-7B model on
multiple benchmarks, including a 2.1% gain on MVBench and a 3.8% gain on TempCompass. Code is
available at https://github.com/falonss703/VideoThinker.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/3567 - Beyond Perceptual Shortcuts - Causal-Inspired Debiasing Optimization for Generalizable Video Reasoning in Lightweight MLLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Jingze, Zhang, Quan, Suo, Hongfei, Cai, Zeqiang, Chen, Hongbo

