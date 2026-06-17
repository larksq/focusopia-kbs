---
doc_type: short
full_text: sources/0221 - Cross-Modal Attention Calibration for LVLM Hallucination Mitigation.md
---

# 0221. Cross-Modal Attention Calibration for LVLM Hallucination Mitigation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cross-Modal Attention Calibration for LVLM Hallucination Mitigation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Cross-Modal_Attention_Calibration_for_LVLM_Hallucination_Mitigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Cross-Modal_Attention_Calibration_for_LVLM_Hallucination_Mitigation_CVPR_2026_paper.pdf

## Abstract-backed summary

Large vision-language models (LVLMs) have shown remarkable capabilities in visual-language
understanding. Despite their success, LVLMs still suffer from generating hallucinations in complex
generation tasks, leading to inconsistencies between visual inputs and generated content. To address
this issue, some approaches have introduced inference-time interventions, such as contrastive
decoding, to reduce overreliance on language priors. However, these approaches overlook
hallucinations stemming from position bias and spurious inter-modality correlations. In this paper,
we propose a Cross-Modal Attention Calibration (CMAC) method to mitigate hallucinations in LVLMs in
a training-free manner. In this method, we design an Inter-Modality Decoding (IMD) module to
alleviate hallucination by a novel contrastive decoding mechanism. IMD masks the value vectors
associated with significant cross-modal attention weights as distortion, which addresses both
uni-modality overreliance and misleading inter-modality correlations. Additionally, a Cross-Modal
Position Calibration (CMPC) module shrinks the position gap of image tokens, alleviating the
position bias in cross-modal attention. Experimental results on diverse hallucination benchmarks
validate the superiority of our method over existing state-of-the-art techniques in reducing
hallucinations for LVLM. Our code will be available.

## Key concepts

- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/0221 - Cross-Modal Attention Calibration for LVLM Hallucination Mitigation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Jiaming, Zhang, Jiacheng, Jie, Zequn, Ma, Lin, Li, Ming, Luo, Xiaonan, Li, Guanbin

