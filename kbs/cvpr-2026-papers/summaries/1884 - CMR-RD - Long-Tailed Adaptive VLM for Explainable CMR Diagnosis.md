---
doc_type: short
full_text: sources/1884 - CMR-RD - Long-Tailed Adaptive VLM for Explainable CMR Diagnosis.md
---

# 1884. CMR-RD: Long-Tailed Adaptive VLM for Explainable CMR Diagnosis

**Source type:** CVPR 2026 accepted paper
**Paper title:** CMR-RD: Long-Tailed Adaptive VLM for Explainable CMR Diagnosis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_CMR-RD_Long-Tailed_Adaptive_VLM_for_Explainable_CMR_Diagnosis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_CMR-RD_Long-Tailed_Adaptive_VLM_for_Explainable_CMR_Diagnosis_CVPR_2026_paper.pdf

## Abstract-backed summary

Cardiac magnetic resonance (CMR) is the clinical gold standard for assessing cardiovascular
diseases, but its interpretation relies on expert experience and remains challenging, particularly
for identifying rare diseases. Existing automated methods lack interpretable reasoning processes,
limiting clinical adoption. Although vision-language models (VLMs) possess basic visual
understanding and text generation capabilities, they still lack verifiable reasoning chains in
medical diagnosis and underperform on minority classes in long-tail distributions. To address these
challenges, we propose CMR-RD, to our knowledge the first VLM for interpretable diagnosis in CMR,
capable of generating explicit diagnostic chains aligned with imaging evidence. We construct a CMR
dataset that reflects real-world clinical distributions, comprising five disease categories
(including two rare conditions) plus normal controls. Building on this, the general-purpose VLM is
aligned to medical and CMR semantics using large-scale medical vision-text data, and cold-start
training is used to enhance its understanding of medical concepts and basic reasoning. To enhance
reasoning and performance on rare samples, we propose Group Phase Policy Optimization (GPPO), which
combines online multi-stage reinforcement learning (RL) with adaptive sampling. GPPO enables the
model to proactively explore rare and underperforming classes, thereby effectively mitigating
long-tail bias. Experiments demonstrate that CMR-RD achieves highly competitive accuracy and
reasoning-chain correctness compared with medical and general VLMs, shows stronger recognition of
rare categories.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1884 - CMR-RD - Long-Tailed Adaptive VLM for Explainable CMR Diagnosis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yansong, Qiu, Zhongxi, Tian, Yun, Jinyu, Zheng, Li, Shuo

