---
doc_type: short
full_text: sources/1618 - ViRC - Enhancing Visual Interleaved Mathematical CoT with Reason Chunking.md
---

# 1618. ViRC: Enhancing Visual Interleaved Mathematical CoT with Reason Chunking

**Source type:** CVPR 2026 accepted paper
**Paper title:** ViRC: Enhancing Visual Interleaved Mathematical CoT with Reason Chunking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_ViRC_Enhancing_Visual_Interleaved_Mathematical_CoT_with_Reason_Chunking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_ViRC_Enhancing_Visual_Interleaved_Mathematical_CoT_with_Reason_Chunking_CVPR_2026_paper.pdf

## Abstract-backed summary

CoT has significantly enhanced the reasoning ability of LLMs while it faces challenges when extended
to multimodal domains, particularly in mathematical tasks.Existing MLLMs typically perform textual
reasoning solely from a single static mathematical image, overlooking dynamic visual acquisition
during reasoning.In contrast, humans repeatedly examine visual image and employ step-by-step
reasoning to prove intermediate propositions.This strategy of decomposing the problem-solving
process into key logical nodes adheres to Miller's Law in cognitive science.Inspired by this
insight, we propose a **ViRC** framework for multimodal mathematical tasks, introducing a **Reason
Chunking** mechanism that structures multimodal mathematical CoT into consecutive **Critical
Reasoning Units (CRUs)** to simulate human expert problem-solving patterns.CRUs ensure intra-unit
textual coherence for intermediate proposition verification while integrating visual information
across units to generate subsequent propositions and support structured reasoning.To this end, we
present **CRUX** dataset by using three visual tools and four reasoning patterns to provide
explicitly annotated CRUs across multiple reasoning paths for each mathematical problem.Leveraging
the CRUX dataset, we propose a progressive training strategy inspired by human cognitive learning,
which includes Instructional SFT, Practice SFT, and Strategic RL, aimed at further strengthening the
Reason Chunking ability of the model.The resulting **ViRC-7B** model achieves a 18.8% average
improvement over baselines across multiple mathematical benchmarks.The codes will be made publicly
available.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1618 - ViRC - Enhancing Visual Interleaved Mathematical CoT with Reason Chunking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Lihong, Li, Liangqi, Feng, Weiwei, Wu, Jiamin, Miao, Changtao, Wu, Tieru, Ma, Rui, Zhang, Bo, Li, Zhe

