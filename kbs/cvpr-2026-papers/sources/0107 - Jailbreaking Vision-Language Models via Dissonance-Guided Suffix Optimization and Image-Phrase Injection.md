---
doc_type: source
venue: CVPR 2026
paper_index: 107
---

# 0107. Jailbreaking Vision-Language Models via Dissonance-Guided Suffix Optimization and Image-Phrase Injection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pi_Jailbreaking_Vision-Language_Models_via_Dissonance-Guided_Suffix_Optimization_and_Image-Phrase_Injection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pi_Jailbreaking_Vision-Language_Models_via_Dissonance-Guided_Suffix_Optimization_and_Image-Phrase_Injection_CVPR_2026_paper.pdf
- Authors: Pi, Jiacheng, Yang, Zhiguo, Huang, Xingxing, Xu, Dongsheng, Zhong, Ruizhi, Ruan, Wenjie
- Local PDF: not downloaded

## Linked summary

- [[summaries/0107 - Jailbreaking Vision-Language Models via Dissonance-Guided Suffix Optimization and Image-Phrase Injection]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/safety-alignment|Safety Alignment]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

The integration of vision and language in Vision-Language Models (VLMs), while enabling multimodal
capabilities, inherently expands their attack surface. Among existing white-box jailbreak methods,
suffix-optimization-based approaches often rely on gradient approximations over discrete token
spaces, yielding insufficient guidance and causing optimization to stagnate in local optima, while
image-perturbation-based ones frequently exhibit poor cross-model transferability. In this work, we
introduce DGSIP, a Dissonance-Guided Suffix Optimization and Image-Phrase Injection framework. DGSIP
leverages predictive dissonance between the target model and an unaligned model to identify tokens
suppressed by safety alignment, using them as a more effective signal than gradient-based cues for
suffix optimization. It further reinforces the attack by jointly optimizing the content and
presentation of phrase embedded in images to leverage VLMs' cross-modal sensitivity. Our extensive
experiments demonstrate that DGSIP outperforms prior baselines across multiple safety benchmarks and
a range of open-source VLMs (e.g., MiniGPT-4, InstructBlip and LLaVA). Notably, compared to
baselines, our method exhibits much stronger transferability to commercial black-box VLMs, such as
GPT-4o-Mini, Gemini 2.0 Flash and Qwen 2.5-VL. Based upon DGSIP, we empirically reveal critical
vulnerabilities in the safeguard mechanisms of current VLMs, highlighting the need for more robust
defense strategies. The implementation is available on https://github.com/Trusted-LLM/DGSIP.

