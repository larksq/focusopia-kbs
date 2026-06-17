---
doc_type: short
full_text: sources/0638 - DeepScan - A Training-Free Framework for Visually Grounded Reasoning in Large Vision-Language Models.md
---

# 0638. DeepScan: A Training-Free Framework for Visually Grounded Reasoning in Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** DeepScan: A Training-Free Framework for Visually Grounded Reasoning in Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_DeepScan_A_Training-Free_Framework_for_Visually_Grounded_Reasoning_in_Large_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_DeepScan_A_Training-Free_Framework_for_Visually_Grounded_Reasoning_in_Large_CVPR_2026_paper.pdf

## Abstract-backed summary

Humans can robustly localize visual evidence and provide grounded answers even in noisy environments
by identifying critical cues and then relating them to the full context in a bottom-up manner.
Inspired by this, we propose DeepScan, a training-free framework that combines Hierarchical
Scanning, Refocusing, and Evidence-Enhanced Reasoning for visually grounded reasoning in Large
Vision-Language Models (LVLMs). Unlike existing methods that pursue one-shot localization of
complete evidence, Hierarchical Scanning performs local cue exploration and multi-scale evidence
extraction to recover evidence in a bottom-up manner, effectively mitigating the impacts of
distractive context. Refocusing then optimizes the localized evidence view through collaboration of
LVLMs and visual experts. Finally, Evidence-Enhanced Reasoning aggregates multi-granular views via a
hybrid evidence memory and yields accurate and interpretable answers. Experimental results
demonstrate that DeepScan significantly boosts LVLMs in diverse visual tasks, especially in
fine-grained visual understanding. It achieves 90.6% overall accuracy on V* when integrated with
Qwen2.5-VL-7B. Moreover, DeepScan provides consistent improvements for LVLMs across various
architectures and model scales without additional adaptation cost. The code will be open-source
soon.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0638 - DeepScan - A Training-Free Framework for Visually Grounded Reasoning in Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yangfu, Zhan, Hongjian, Chen, Jiawei, Gong, Yuning, Liu, Qi, Lu, Yue

