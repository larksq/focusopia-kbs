---
doc_type: short
full_text: sources/3671 - KVSmooth - Mitigating Hallucination in Multi-modal Large Language Models through Key-Value Smoothing.md
---

# 3671. KVSmooth: Mitigating Hallucination in Multi-modal Large Language Models through Key-Value Smoothing

**Source type:** CVPR 2026 accepted paper
**Paper title:** KVSmooth: Mitigating Hallucination in Multi-modal Large Language Models through Key-Value Smoothing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_KVSmooth_Mitigating_Hallucination_in_Multi-modal_Large_Language_Models_through_Key-Value_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_KVSmooth_Mitigating_Hallucination_in_Multi-modal_Large_Language_Models_through_Key-Value_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite the significant progress of Multi-modal Large Language Models (MLLMs) across diverse tasks,
hallucination, which corresponds to the generation of visually inconsistent objects, attributes, or
relations, remains a major obstacle to their reliable deployment. Unlike pure language models, MLLMs
must ground their generation process in visual inputs; However, existing models often suffer from
semantic drift during decoding, causing outputs to diverge from visual facts as the sequence length
increases.To address this, we propose KVSmooth, a training-free, plug-and-play method that mitigates
hallucination by performing attention-entropy-guided adaptive smoothing on hidden states.
Specifically, KVSmooth applies an exponential moving average (EMA) to both keys and values in the
KV-Cache while dynamically quantifying the sink degree of each token through its attention
distribution entropy to adaptively adjust the smoothing strength. Unlike computationally expensive
retraining or contrastive decoding methods, KVSmooth operates efficiently during inference without
additional training or model modification. Extensive experiments demonstrate that KVSmooth
significantly reduces hallucination (\mathit CHAIR _ S from 41.8 -> 18.2) while improving overall
performance (F_1 score from 77.5 -> 79.2), achieving higher precision and recall simultaneously,
whereas prior methods often sacrifice one for the other, thereby validating the effectiveness and
generality of our method.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/3671 - KVSmooth - Mitigating Hallucination in Multi-modal Large Language Models through Key-Value Smoothing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Siyu, Chen, Feiyang, Zhang, Xiaojin, He, Kun

