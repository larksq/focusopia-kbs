---
doc_type: short
full_text: sources/3403 - SVHalluc - Benchmarking Speech-Vision Hallucination in Audio-Visual Large Language Models.md
---

# 3403. SVHalluc: Benchmarking Speech-Vision Hallucination in Audio-Visual Large Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** SVHalluc: Benchmarking Speech-Vision Hallucination in Audio-Visual Large Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_SVHalluc_Benchmarking_Speech-Vision_Hallucination_in_Audio-Visual_Large_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_SVHalluc_Benchmarking_Speech-Vision_Hallucination_in_Audio-Visual_Large_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite the success of audio-visual large-language models (LLMs), they can produce plausible but
ungrounded outputs, termed hallucination. Existing benchmarks focus on environmental sounds (e.g.,
dog barking) to indicate event occurrence. In contrast, human speech carries fundamentally
different, rich semantics and temporal structures, yet it remains unexplored whether current models
can accurately align speech content with corresponding visual signals. In this work, we show that
speech content can induce hallucinations in audio-visual LLMs. To systematically study this, we
introduce SVHalluc, the first comprehensive benchmark for evaluating speech-vision hallucination in
audio-visual LLMs. Our benchmark diagnoses speech-vision hallucinations from two critical and
complementary aspects: semantic and temporal. Experimental results demonstrate that state-of-the-art
open-source audio-visual LLMs struggle with aligning speech content with corresponding visual
signals, with a near-random accuracy on multiple tasks. In contrast, Gemini-2.5 Pro significantly
outperforms the open-source models. Our analysis suggests that their failures stem from limited
ability in cross-modality understanding, despite strong performance in single-modality perception.
Our work uncovers a new and fundamental limitation of current audio-visual LLMs and highlights the
need for speech-grounded video comprehension. Project page:
https://chenshuang-zhang.github.io/projects/svhalluc/.

## Key concepts

- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/3403 - SVHalluc - Benchmarking Speech-Vision Hallucination in Audio-Visual Large Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Chenshuang, Kim, Kyeong Seon, Liu, Chengxin, Oh, Tae-Hyun

